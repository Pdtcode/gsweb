import { NextRequest, NextResponse } from "next/server";

import { posSanityWriter } from "@/lib/pos/sanity-writer";
import { claimStudioRequest } from "@/lib/studio-request";

/**
 * CSV of the orders waiting to ship (names, emails, addresses) for the Order
 * Manager's export button. Only for Studio users: the button first creates an
 * `exportRequest` document with the editor's own Sanity login and posts its id
 * (see lib/studio-request.ts). There is deliberately no GET, so a plain link
 * can't download customer addresses.
 */

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => null)) as { requestId?: unknown } | null;
  const claim = await claimStudioRequest(posSanityWriter, body?.requestId, { type: "exportRequest" });
  if (!claim.ok) {
    return NextResponse.json({ error: claim.error }, { status: claim.status, headers: corsHeaders });
  }

  try {
    // Fetch all orders with PROCESSING status from Sanity
    const processingOrders = await posSanityWriter.fetch(`
      *[_type == "order" && status == "PROCESSING"] | order(createdAt desc) {
        _id,
        orderNumber,
        customerName,
        customerEmail,
        shippingFirstName,
        shippingLastName,
        shippingAddress,
        shippingCity,
        shippingState,
        shippingZipCode,
        shippingCountry,
        total,
        createdAt,
        items[] {
          name,
          sku,
          color,
          size,
          quantity,
          price
        }
      }
    `);

    if (processingOrders.length === 0) {
      return NextResponse.json(
        { message: "No processing orders found" },
        { status: 404, headers: corsHeaders }
      );
    }

    // Convert to CSV format
    const csvHeaders = [
      "Order Number",
      "Customer Name", 
      "Customer Email",
      "Shipping Name",
      "Street Address",
      "City",
      "State",
      "Postal Code",
      "Country",
      "Order Total",
      "Items",
      "Order Date"
    ];

    const csvRows = processingOrders.map((order: any) => {
      // Format items as a simple string with SKU, color, size
      const itemsString = order.items
        ?.map((item: any) => {
          const details = [
            item.sku ? `SKU: ${item.sku}` : null,
            item.color ? `Color: ${item.color}` : null,
            item.size ? `Size: ${item.size}` : null,
          ].filter(Boolean).join(", ");
          const detailsStr = details ? ` (${details})` : "";
          return `${item.quantity}x ${item.name}${detailsStr} - $${item.price}`;
        })
        .join("; ") || "No items";

      // Format date
      const orderDate = new Date(order.createdAt).toLocaleDateString();

      return [
        order.orderNumber || "",
        order.customerName || "",
        order.customerEmail || "",
        [order.shippingFirstName, order.shippingLastName].filter(Boolean).join(" ") || order.customerName || "",
        order.shippingAddress || "",
        order.shippingCity || "",
        order.shippingState || "",
        order.shippingZipCode || "",
        order.shippingCountry || "United States",
        `$${order.total?.toFixed(2) || "0.00"}`,
        `"${itemsString}"`, // Wrap in quotes to handle commas in item descriptions
        orderDate
      ];
    });

    // Combine headers and rows
    const csvContent = [csvHeaders, ...csvRows]
      .map(row => row.join(","))
      .join("\n");

    // Generate filename with current date
    const today = new Date().toISOString().split('T')[0];
    const filename = `processing-orders-${today}.csv`;

    // Return CSV file
    return new NextResponse(csvContent, {
      status: 200,
      headers: {
        "Content-Type": "text/csv",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "private, no-store",
        ...corsHeaders,
      },
    });

  } catch (error) {
    console.error("Error exporting processing orders:", error);
    return NextResponse.json(
      { error: "Export failed" },
      { status: 500, headers: corsHeaders }
    );
  }
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 200, headers: corsHeaders });
}
