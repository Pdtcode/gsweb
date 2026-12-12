import Stripe from "stripe";
import { NextResponse } from "next/server";

import prisma from "@/lib/prismaClient";
import { client as sanityClient } from "@/sanity/lib/client";
import { validateAndExpandBundle, type BundleExpansion } from "@/lib/bundles";
import { getSpendDiscount } from "@/lib/spend-campaign";
import { getSpendCampaign } from "@/lib/spend-campaign-server";
import { getProductPrices, getPromoCode } from "@/lib/checkout-pricing-server";
import { evaluatePromo } from "@/lib/promo";
import { calculateServiceFee, getServiceFeePercentage } from "@/lib/service-fee";
import { connectSplitParams } from "@/lib/connect-split";
import { heldQuantities } from "@/lib/pos/stock-holds";
import { normalizeShippingAddress, serverDetailsError } from "@/lib/checkout-validation";

// Make sure the Stripe secret key is defined
if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error("Missing Stripe secret key");
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// Shown on the customer's bank statement.
const STATEMENT_DESCRIPTOR = "GS Design Research";

// Stripe is retiring `statement_descriptor` for card payments. The live account
// (2023) is still allowed it, and it shows exactly "GS DESIGN RESEARCH". Newer
// accounts — including the test sandbox used by preview deploys — reject it, so
// fall back to `statement_descriptor_suffix`, which Stripe renders after the
// account's prefix ("PTRINH* ..."). Trying the full descriptor first keeps live
// statements unchanged until Stripe retires it there too. The rejection has no
// error code or param, so it can only be recognised by its message.
async function createPaymentIntent(params: Stripe.PaymentIntentCreateParams) {
  try {
    return await stripe.paymentIntents.create({
      ...params,
      statement_descriptor: STATEMENT_DESCRIPTOR,
    });
  } catch (error) {
    const unsupported =
      error instanceof Stripe.errors.StripeInvalidRequestError &&
      /statement_descriptor parameter is not supported/.test(error.message);

    if (!unsupported) throw error;

    console.log("statement_descriptor rejected by this Stripe account - retrying with statement_descriptor_suffix");

    return stripe.paymentIntents.create({
      ...params,
      statement_descriptor_suffix: STATEMENT_DESCRIPTOR,
    });
  }
}

export async function POST(request: Request) {
  try {
    console.log("=== Payment Intent Request Started ===");
    const requestBody = await request.json();
    console.log("Request body:", JSON.stringify(requestBody, null, 2));
    // Only the promo CODE is read from `discount`, and `serviceFee` is ignored:
    // every amount below is worked out here. `expectedTotal` is what the
    // checkout page showed — used only to stop before charging a different one.
    const { items, shipping, metadata, discount, expectedTotal } = requestBody;
    const { deliveryMethod, pickupLocationId, pickupLocationName, shippingApartment } = requestBody;

    if (!Array.isArray(items) || !items.length) {
      console.error("No items provided in request");
      return NextResponse.json(
        { error: "Items are required" },
        { status: 400 },
      );
    }

    // Quantities come from the client too. A zero, fractional or negative one
    // would shrink the subtotal (and the fee) without touching stock.
    if (!items.every((item: any) => Number.isInteger(item?.quantity) && item.quantity >= 1)) {
      console.error("Invalid item quantity in request");
      return NextResponse.json(
        { error: "Every item needs a quantity of at least 1" },
        { status: 400 },
      );
    }

    // Validate deliveryMethod. "inperson" is a face-to-face sale: the customer
    // pays by card while standing with us and takes the goods away, so it needs
    // neither a shipping address nor a pickup location.
    const VALID_DELIVERY_METHODS = ["shipping", "pickup", "inperson"];

    if (!deliveryMethod || !VALID_DELIVERY_METHODS.includes(deliveryMethod)) {
      console.error("Invalid or missing deliveryMethod:", deliveryMethod);
      return NextResponse.json(
        { error: "deliveryMethod must be 'shipping', 'pickup' or 'inperson'" },
        { status: 400 },
      );
    }

    // Refuse bad customer details before anything is created or charged
    const detailsProblem = serverDetailsError({
      name: metadata?.customer_name,
      email: metadata?.customer_email,
      phone: metadata?.customer_phone,
      shippingAddress: metadata?.shipping_address,
      needsAddress: deliveryMethod === "shipping",
    });

    if (detailsProblem) {
      return NextResponse.json({ error: detailsProblem }, { status: 400 });
    }

    // Only collect-later pickups need a location verified against Sanity
    if (deliveryMethod === "pickup") {
      if (!pickupLocationId) {
        console.error("pickupLocationId missing for pickup order");
        return NextResponse.json(
          { error: "pickupLocationId is required for pickup orders" },
          { status: 400 },
        );
      }

      // Verify pickup location is active in Sanity (CDN staleness ~60s — acceptable)
      const activeLocationId = await sanityClient.fetch<string | null>(
        `*[_type == "pickupLocation" && _id == $id && isActive == true][0]._id`,
        { id: pickupLocationId }
      );

      if (!activeLocationId) {
        console.error("Invalid or inactive pickup location:", pickupLocationId);
        return NextResponse.json(
          { error: "Invalid or inactive pickup location" },
          { status: 400 },
        );
      }
    }

    console.log("Items validation passed, found", items.length, "items");

    // --- Retired products -------------------------------------------------
    // A product switched off in the Studio disappears from every storefront
    // query, but carts live in localStorage and can outlive that change. Re-read
    // the flag here so a stale cart cannot quietly buy something the client has
    // pulled. Bundle lines are covered separately: the bundle query itself drops
    // any bundle with a hidden component.
    const plainProductIds = items
      .filter((item: any) => !item?.bundle && item?.id)
      .map((item: any) => item.id);

    if (plainProductIds.length > 0) {
      // item.id is a Sanity _id for most lines but a slug for some, so match both.
      const retiredProducts = await sanityClient.fetch<Array<{ name: string }>>(
        `*[_type == "product" && isActive == false && (_id in $ids || slug.current in $ids)]{ name }`,
        { ids: plainProductIds },
      );

      if (retiredProducts.length > 0) {
        const names = retiredProducts.map((product) => product.name).join(", ");

        console.log(`❌ CHECKOUT BLOCKED - retired product(s) in cart: ${names}`);

        return NextResponse.json(
          {
            error: `No longer available: ${names}. Please remove ${retiredProducts.length > 1 ? "these items" : "this item"} from your cart.`,
          },
          { status: 400 },
        );
      }
    }

    // --- Bundle validation & expansion ------------------------------------
    // A bundle has no stock of its own — it is expanded below into one
    // OrderItem per component, which the Stripe webhook then decrements like
    // any other line. The bundle is re-read from Sanity here so price,
    // component list and stock all come from the server; the client payload
    // only says WHICH variant the customer picked.
    const bundleExpansions = new Map<number, BundleExpansion>();

    for (let i = 0; i < items.length; i++) {
      const item = items[i];

      if (!item?.bundle) continue;

      console.log(`🎁 Validating bundle "${item.bundle.slug}" (qty ${item.quantity})`);

      const result = await validateAndExpandBundle(
        item.bundle.slug,
        item.bundle.selections || [],
        item.quantity,
      );

      if (!result.ok || !result.expansion) {
        console.error("Bundle validation failed:", result.error);

        return NextResponse.json(
          { error: result.error || "Bundle is no longer available" },
          { status: 400 },
        );
      }

      bundleExpansions.set(i, result.expansion);

      // Never trust a client-supplied bundle price or name
      item.price = result.expansion.bundle.bundlePrice;
      item.name = result.expansion.bundle.name;

      console.log(
        `✅ Bundle "${item.name}" verified at $${item.price} → ${result.expansion.lines.length} component row(s)`,
      );
    }

    // --- Product prices ---------------------------------------------------
    // Plain lines are re-priced from Sanity the same way bundles are above.
    // The cart's price is whatever was current when the item was added (or
    // whatever someone typed into the request), so it is never charged.
    // A line with no id has nothing to look up and is rejected, not trusted.
    const prices =
      plainProductIds.length > 0 ? await getProductPrices(plainProductIds) : new Map<string, number>();

    for (const item of items) {
      if (item.bundle) continue;

      const price = item.id ? prices.get(item.id) : undefined;

      if (price === undefined) {
        console.error(`❌ CHECKOUT BLOCKED - no Sanity price for cart item "${item.name}" (${item.id})`);

        return NextResponse.json(
          {
            error: `${item.name || "An item in your cart"} is no longer available. Please remove it from your cart.`,
          },
          { status: 400 },
        );
      }

      if (price !== item.price) {
        console.log(`💲 "${item.name}" re-priced from $${item.price} (cart) to $${price} (Sanity)`);
      }

      item.price = price;
    }

    // Validate inventory before processing payment
    const inventoryValidation = [];
    let hasStockIssues = false;

    for (const item of items) {
      console.log("Processing item:", item.name, "with variantId:", item.variantId);

      if (!item.variantId) {
        console.log("Skipping item without variantId");
        continue; // Skip validation for products without variants
      }

      // Try to find variant by SKU first, then by ID if SKU fails
      let variant = null;
      try {
        console.log("Trying to find variant by SKU:", item.variantId);
        variant = await prisma.productVariant.findUnique({
          where: { sku: item.variantId },
          include: {
            Product: {
              select: {
                name: true,
              },
            },
          },
        });
        console.log("Variant found by SKU:", variant ? "YES" : "NO");
      } catch (error) {
        console.log("SKU lookup failed, trying ID lookup");
        // If SKU lookup fails, try ID lookup
        variant = await prisma.productVariant.findUnique({
          where: { id: item.variantId },
          include: {
            Product: {
              select: {
                name: true,
              },
            },
          },
        });
        console.log("Variant found by ID:", variant ? "YES" : "NO");
      }

      // If still not found, try to find by size/color combination
      if (!variant && item.variantSize && item.variantColor) {
        console.log("Trying to find variant by size/color:", item.variantSize, item.variantColor);
        // Try multiple ways to find the product - by ID, slug, or name
        const allVariants = await prisma.productVariant.findMany({
          where: {
            Product: {
              OR: [
                { id: item.id },
                { slug: { contains: "yots2025" } },
                { name: { contains: "Year of the Snake" } }
              ]
            }
          },
          include: {
            Product: {
              select: {
                name: true,
                id: true,
                slug: true
              },
            },
          },
        });

        console.log("Available variants for this product:");
        allVariants.forEach((v, index) => {
          console.log(`  ${index + 1}. ID: ${v.id}, SKU: ${v.sku}, Size: "${v.size}", Color: "${v.color}", Stock: ${v.stock}`);
        });

        // Try to match by size and color in the variant's size field
        variant = allVariants.find(v =>
          v.size.toLowerCase().includes(item.variantSize.toLowerCase()) &&
          (v.size.toLowerCase().includes(item.variantColor.toLowerCase()) ||
           v.color?.toLowerCase().includes(item.variantColor.toLowerCase()))
        );

        console.log("Variant found by size/color match:", variant ? "YES" : "NO");
        if (variant) {
          console.log("Matched variant:", variant.sku, variant.size);
        } else {
          console.log("No size/color match found for:", item.variantSize, "+", item.variantColor);
        }
      }

      if (!variant) {
        console.log("❌ VARIANT NOT FOUND - Adding to inventory issues");
        console.log("Searched for variantId:", item.variantId);
        console.log("Searched for size/color:", item.variantSize, "+", item.variantColor);
        inventoryValidation.push({
          productName: item.name,
          variantId: item.variantId,
          issue: "Product variant not found",
        });
        hasStockIssues = true;
        continue;
      }

      // Stock held by an in-progress POS sale (docs/pos-plan.md) isn't for sale
      const held = (await heldQuantities(prisma, [variant.id], new Date())).get(variant.id) ?? 0;
      const available = Math.max(0, variant.stock - held);

      console.log("✅ VARIANT FOUND:", variant.sku, "- Stock:", variant.stock, "- Held:", held);

      if (available < item.quantity) {
        inventoryValidation.push({
          productName: variant.Product.name,
          variantId: item.variantId,
          variantSize: variant.size,
          variantColor: variant.color,
          requestedQuantity: item.quantity,
          availableStock: available,
          issue: `Only ${available} units available`,
        });
        hasStockIssues = true;
      }
    }

    // If there are stock issues, return error with details
    if (hasStockIssues) {
      console.log("❌ CHECKOUT FAILED - Stock Issues:");
      console.log(JSON.stringify(inventoryValidation, null, 2));
      return NextResponse.json(
        {
          error: "Insufficient stock for one or more items",
          stockIssues: inventoryValidation,
        },
        { status: 400 }
      );
    }

    console.log("✅ All inventory validation passed - proceeding to payment intent creation");

    // Extract customer info from metadata if available
    const customerName = metadata?.customer_name || "";
    const customerEmail = metadata?.customer_email || "";
    const shippingAddress = normalizeShippingAddress(metadata?.shipping_address || "");

    // Parse shipping address for storing in shipping object
    const addressParts = shippingAddress
      .split(",")
      .map((part: string) => part.trim());
    const shippingAddressData =
      addressParts.length >= 5
        ? {
            line1: addressParts[0],
            city: addressParts[1],
            state: addressParts[2],
            postal_code: addressParts[3],
            country: addressParts[4], // ISO country codes expected
          }
        : undefined;

    // Everything that is not shipped has no address to carry, so pickup and
    // in-person orders are treated the same way here.
    const isShipping = deliveryMethod === "shipping";
    const isPickup = deliveryMethod === "pickup";

    // Per user decision: non-shipped orders skip billing address — Stripe gets
    // name/email only. Clear shipping data to prevent any stale address.
    const effectiveShippingAddressData = isShipping
      ? shippingAddressData
      : undefined;

    // Calculate subtotal from items
    const subtotal = items.reduce(
      (sum: number, item: any) => sum + item.price * item.quantity,
      0,
    );

    // Promo code: the client names the code; the code is re-read from Sanity
    // and its discount (items and service fee) worked out here, by the same
    // rules /api/validate-promo previews with. A code that has stopped
    // applying since it was entered fails the checkout rather than being
    // silently dropped, so the customer is never charged more than they saw
    // without being told.
    const promoCode = typeof discount?.code === "string" ? discount.code.trim() : "";
    let discountAmount = 0;
    let promoServiceFeeDiscount = null;

    if (promoCode) {
      const promo = evaluatePromo(await getPromoCode(promoCode), subtotal);

      if (!promo.ok) {
        console.log(`❌ CHECKOUT BLOCKED - promo "${promoCode}": ${promo.error}`);

        return NextResponse.json(
          { error: `${promo.error}. Please remove the code and try again.` },
          { status: 400 },
        );
      }

      discountAmount = promo.discountAmount;
      promoServiceFeeDiscount = promo.serviceFeeDiscount;
    }

    // Site-wide Spend & Save campaign: worked out here from the items subtotal
    // (bundles already re-priced above), never taken from the client. It
    // stacks with any promo code.
    const spendCampaign = await getSpendCampaign({ fresh: true });
    const { discount: campaignDiscount } = getSpendDiscount(subtotal, spendCampaign);
    const campaignName = campaignDiscount > 0 ? spendCampaign!.name : null;

    const subtotalAfterDiscount = Math.max(0, subtotal - discountAmount - campaignDiscount);

    // Service fee: on the pre-discount subtotal (§5 of CLAUDE.md), less any
    // fee discount the promo code grants. Never from the client — it is also
    // the amount the platform keeps via application_fee_amount.
    const {
      baseServiceFee,
      serviceFeeDiscount,
      finalServiceFee: serviceFeeAmount,
    } = calculateServiceFee(subtotal, promoServiceFeeDiscount ?? undefined);

    const total = subtotalAfterDiscount + serviceFeeAmount;

    // The checkout page sends the total it showed. If a price, promo code or
    // the Spend & Save offer changed since then, stop BEFORE creating the
    // payment or the order and hand back the real figures so the page can
    // update and let the customer decide.
    if (typeof expectedTotal === "number" && Math.abs(expectedTotal - total) >= 0.01) {
      console.log(`⚠️ Total changed: page showed $${expectedTotal.toFixed(2)}, server computes $${total.toFixed(2)}`);

      return NextResponse.json(
        {
          error: "Your total has changed",
          totalChanged: true,
          total,
          discountAmount,
          campaignDiscount,
          // In cart order, so the page can update each line's price
          prices: items.map((item: any) => ({ id: item.id, price: item.price })),
        },
        { status: 409 },
      );
    }

    // Shipping cost (optional, could be zero)
    const shippingCost = shipping?.cost || 0;

    // Calculate platform fee if Stripe Connect is enabled
    // Platform keeps the service fee, client receives the product cost
    const connectedAccountId = process.env.STRIPE_CONNECTED_ACCOUNT_ID;
    let platformFeeAmount = 0;

    if (connectedAccountId && serviceFeeAmount > 0) {
      // Platform keeps the entire service fee
      platformFeeAmount = Math.round(serviceFeeAmount * 100); // convert to cents
      console.log(`💰 Service fee split:
        Product subtotal (after discount): $${subtotalAfterDiscount.toFixed(2)}
        Service fee (platform keeps): $${serviceFeeAmount.toFixed(2)}
        Total charged to customer: $${total.toFixed(2)}
        Client receives: $${subtotalAfterDiscount.toFixed(2)}
      `);
    }

    // Prepare payment intent parameters
    const paymentIntentParams: any = {
      amount: Math.round(total * 100), // total in cents
      currency: "usd",
      metadata: {
        ...metadata,
        subtotal: subtotal.toString(),
        discount_amount: discountAmount.toString(),
        discount_code: promoCode,
        campaign_discount: campaignDiscount.toString(),
        campaign_name: campaignName || "",
        service_fee_base: baseServiceFee.toString(),
        service_fee_discount: serviceFeeDiscount.toString(),
        service_fee_final: serviceFeeAmount.toString(),
        service_fee_percentage: getServiceFeePercentage().toString(),
        total: total.toString(),
        shipping_cost: shippingCost.toString(),
        item_count: items.length.toString(),
        created_at: new Date().toISOString(),
        items: JSON.stringify(
          items.map((item: any) => ({
            id: item.id,
            variantId: item.variantId,
            quantity: item.quantity,
            price: item.price,
            name: item.name,
          })),
        ),
        user_id: metadata?.user_id || "",
        // Add platform fee info to metadata (service fee split model)
        platform_fee_amount: platformFeeAmount > 0 ? (platformFeeAmount / 100).toString() : undefined,
        connected_account_id: connectedAccountId || undefined,
      },
      description: `Order for ${customerName || "Customer"}`,
      // receipt_email removed - using custom email service instead of Stripe receipts
      payment_method_types: ["card"],
      // statement descriptor is added by createPaymentIntent()
      shipping: effectiveShippingAddressData
        ? {
            name: customerName,
            address: effectiveShippingAddressData,
          }
        : undefined,
      capture_method: "automatic",
    };

    // Route the payment to the client's connected account, if one is set up
    Object.assign(
      paymentIntentParams,
      connectSplitParams(connectedAccountId, platformFeeAmount),
    );

    // Create the payment intent
    const paymentIntent = await createPaymentIntent(paymentIntentParams);

    // Create order in the database
    try {
      const firebaseUid = metadata?.user_id || null;

      let user = null;

      if (firebaseUid) {
        user = await prisma.user.findUnique({
          where: { firebaseUid },
        });
      }

      if (!user && customerEmail) {
        user = await prisma.user.findUnique({
          where: { email: customerEmail },
        });
      }

      if (!user && customerEmail) {
        user = await prisma.user.create({
          data: {
            email: customerEmail,
            name: customerName,
            firebaseUid: firebaseUid || null,
          },
        });
      }

      if (!user) {
        throw new Error("Could not identify user for this order");
      }

      // Idempotency check: if an order already exists for this payment intent, return it
      // This prevents duplicate orders when users retry checkout or when the endpoint is called multiple times
      const existingOrder = await prisma.order.findFirst({
        where: { stripePaymentIntentId: paymentIntent.id },
      });

      if (existingOrder) {
        console.log(`Order already exists for payment intent ${paymentIntent.id}: ${existingOrder.orderNumber}`);
        // Skip order creation — order already exists
        // Still return the client secret so the frontend can complete payment
        return NextResponse.json({
          clientSecret: paymentIntent.client_secret,
          total,
          campaignDiscount,
        });
      }

      // Address management removed - users will use browser autofill

      // Create the order
      console.log("\n📝 Creating order in database...");
      console.log("Payment Intent ID:", paymentIntent.id);
      console.log("User ID:", user.id);
      console.log("Total:", total);

      // Parse shipping address from metadata
      const shippingParts = shippingAddress.split(",").map((part: string) => part.trim());

      const order = await prisma.order.create({
        data: {
          orderNumber: `ORD-${Date.now()}`,
          userId: user.id,
          total: total, // This includes subtotal + service fee - discounts
          campaignDiscount: campaignDiscount > 0 ? campaignDiscount : null,
          campaignName,
          status: "PROCESSING",
          stripePaymentIntentId: paymentIntent.id,
          platformFeeAmount: platformFeeAmount > 0 ? platformFeeAmount / 100 : null,
          connectedAccountId: connectedAccountId || null,
          shippingFirstName: customerName.split(' ')[0] || null,
          shippingLastName: customerName.split(' ').slice(1).join(' ') || null,
          shippingEmail: customerEmail || null,
          shippingPhone: metadata?.customer_phone || null,
          shippingAddress: isShipping ? (shippingParts[0] || null) : null,
          shippingCity: isShipping ? (shippingParts[1] || null) : null,
          shippingState: isShipping ? (shippingParts[2] || null) : null,
          shippingZipCode: isShipping ? (shippingParts[3] || null) : null,
          shippingCountry: isShipping ? (shippingParts[4] || null) : null,
          // Fulfillment fields (Phase 7)
          deliveryMethod,
          pickupLocationId: isPickup ? pickupLocationId : null,
          pickupLocationName: isPickup ? pickupLocationName : null,
          shippingApartment: isShipping ? (shippingApartment || null) : null,
        },
      });

      console.log(`✅ Order created: ${order.orderNumber} (ID: ${order.id})`);
      // Note: Email confirmation is sent via Stripe webhook after payment succeeds and inventory is decremented

      // Create order items
      console.log(`\n📦 Creating ${items.length} order item(s)...`);

      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        console.log(`\n--- Processing item ${i + 1}/${items.length} ---`);
        console.log("Item:", {
          id: item.id,
          name: item.name,
          variantId: item.variantId,
          variantSize: item.variantSize,
          variantColor: item.variantColor,
          quantity: item.quantity
        });

        try {
          // Bundle line: write one OrderItem per component instead of a single
          // row. Each row carries a real productId + SKU, so decrementOrderStock
          // deducts them exactly as it would for separately-purchased products.
          const expansion = bundleExpansions.get(i);

          if (expansion) {
            console.log(
              `🎁 Expanding bundle "${expansion.bundle.name}" into ${expansion.lines.length} order item(s)`,
            );

            for (const line of expansion.lines) {
              // Allocation is computed per single bundle, so scale by how many
              // bundles were purchased. This keeps the row totals summing to
              // exactly bundlePrice × quantity.
              const rowQuantity = line.quantity * item.quantity;

              const variant = await prisma.productVariant.findUnique({
                where: { sku: line.sku },
              });

              await prisma.orderItem.create({
                data: {
                  orderId: order.id,
                  productId: line.productId,
                  variantId: variant?.id ?? null,
                  sku: line.sku,
                  quantity: rowQuantity,
                  price: line.unitPriceCents / 100,
                },
              });

              console.log(
                `  ✅ ${line.productName} (${line.sku}) ×${rowQuantity} @ $${(line.unitPriceCents / 100).toFixed(2)}`,
              );
            }

            continue;
          }

          let product = null;

          product = await prisma.product.findFirst({
            where: { slug: item.id },
            include: { ProductVariant: true },
          });

          if (!product) {
            product = await prisma.product.findFirst({
              where: { id: item.id },
              include: { ProductVariant: true },
            });

            if (!product && item.originalId) {
              product = await prisma.product.findFirst({
                where: { id: item.originalId },
                include: { ProductVariant: true },
              });
            }

            if (!product && item.name) {
              product = await prisma.product.findFirst({
                where: { name: item.name },
                include: { ProductVariant: true },
              });
            }
          }

          if (!product) {
            product = await prisma.product.create({
              data: {
                name: item.name || `Product from order ${order.id}`,
                description: item.description || "Added during checkout",
                price: item.price,
                images: item.image ? [item.image] : [],
                slug: item.id || `temp-product-${Date.now()}`,
                inStock: true,
              },
              include: { ProductVariant: true },
            });
          }

          let variantId = null;
          let variantSku = null;

          // Try to find variant by size and color, or by ID/SKU
          if (product) {
            let variant = null;

            // First try to find by size and color if provided
            if (item.variantSize || item.variantColor) {
              variant = product.ProductVariant.find(
                (v) =>
                  (item.variantSize ? v.size === item.variantSize : true) &&
                  (item.variantColor ? v.color === item.variantColor : true)
              );
            }

            // Fallback to finding by ID or SKU
            if (!variant && item.variantId) {
              variant = product.ProductVariant.find(
                (v) => v.id === item.variantId || v.sku === item.variantId
              );
            }

            if (variant) {
              variantId = variant.id;
              variantSku = variant.sku;
              console.log(`✅ Variant matched: ${variant.sku} (ID: ${variant.id})`);
              // Note: Stock will be decremented by Stripe webhook on payment success
              // Do NOT decrement here to avoid double decrement
            } else {
              console.log(`⚠️ No variant found for this item`);
              // If we couldn't find variant but have a variantId that looks like a SKU, store it
              if (item.variantId && !item.variantId.includes('-')) {
                // Likely an ID, not a SKU
                variantId = item.variantId;
              } else if (item.variantId) {
                // Likely a SKU
                variantSku = item.variantId;
              }
            }
          }

          console.log(`💾 Creating order item with variantId: ${variantId || 'null'}, sku: ${variantSku || 'null'}`);

          await prisma.orderItem.create({
            data: {
              orderId: order.id,
              productId: product.id,
              variantId,
              sku: variantSku,
              quantity: item.quantity,
              price: product.price,
            },
          });

          console.log(`✅ Order item created successfully`);
        } catch (error) {
          console.error(
            `Error processing item: ${
              error instanceof Error ? error.message : "Unknown error"
            }`,
          );
        }
      }
    } catch (orderError) {
      console.error(
        `Error creating order: ${
          orderError instanceof Error ? orderError.message : "Unknown error"
        }`,
      );
    }

    return NextResponse.json({
      clientSecret: paymentIntent.client_secret,
      total,
      campaignDiscount,
    });
  } catch (error: any) {
    console.error("Payment intent creation error:", error.message);
    if (process.env.NODE_ENV === 'development') {
      console.error("Error stack:", error.stack);
    }
    return NextResponse.json({
      error: error.message || "Internal server error"
    }, { status: 500 });
  }
}
