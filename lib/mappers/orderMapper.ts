/**
 * Centralized order mapper: Neon DB → Sanity CMS
 *
 * Purpose: Single source of truth for field mapping logic.
 * Eliminates duplicate mapping code and null/empty-string pollution.
 */

import type { SanityClient } from '@sanity/client';

import { legacyOrderDocId, moveDocToId, orderDocId } from '@/lib/sanity-private-ids';

/**
 * Type representing a Neon order with all required relations loaded.
 * Matches the Prisma query shape used by both dualSyncService and sync-orders route.
 */
export interface NeonOrderWithRelations {
  id: string;
  orderNumber: string;
  userId: string;
  total: any; // Prisma Decimal type
  // Spend & Save discount; optional so callers selecting older shapes still type-check
  campaignDiscount?: any; // Prisma Decimal type
  campaignName?: string | null;
  status: string;
  stripePaymentIntentId: string | null;
  shippingFirstName: string | null;
  shippingLastName: string | null;
  shippingEmail: string | null;
  shippingPhone: string | null;
  shippingAddress: string | null; // Note: This is the street address in Neon
  shippingCity: string | null;
  shippingState: string | null;
  shippingZipCode: string | null;
  shippingCountry: string | null;
  deliveryMethod: string | null;
  pickupLocationId: string | null;
  pickupLocationName: string | null;
  shippingApartment: string | null;
  // "web" | "pos"; optional so callers selecting older shapes still type-check
  channel?: string | null;
  // POS only, e.g. "stripe_app"
  paymentMethod?: string | null;
  // POS refunds; the status is CANCELLED once refunded
  refundedAt?: Date | null;
  // POS: who was signed in when the sale was made
  posSoldBy?: string | null;
  createdAt: Date;
  updatedAt: Date;
  archivedAt?: Date | null;
  User: {
    email: string;
    name: string | null;
  };
  OrderItem: Array<{
    id: string;
    productId: string;
    variantId: string | null;
    quantity: number;
    price: any; // Prisma Decimal type
    Product: {
      name: string;
    };
    ProductVariant?: {
      sku: string;
      color: string | null;
      size: string | null;
    } | null;
  }>;
}

/**
 * Recursively filters out null and undefined values from an object.
 * Arrays are preserved as-is (filtering happens on individual array item fields).
 *
 * This prevents empty strings and null values from being synced to Sanity.
 */
export function filterNullishValues<T extends Record<string, any>>(
  obj: T
): T {
  return Object.fromEntries(
    Object.entries(obj)
      .filter(([_, v]) => v !== undefined && v !== null)
      .map(([k, v]) => {
        if (Array.isArray(v)) {
          // For arrays, recursively filter each item but keep the array
          return [k, v.map(item =>
            typeof item === 'object' && item !== null
              ? filterNullishValues(item)
              : item
          )];
        } else if (typeof v === 'object' && v !== null && !(v instanceof Date)) {
          // For nested objects (not Dates), recurse
          return [k, filterNullishValues(v)];
        }
        return [k, v];
      })
  ) as T;
}

/**
 * Maps a Neon order with relations to a Sanity order document.
 *
 * Key behaviors:
 * - Uses ?? undefined (NOT || "") to avoid empty-string pollution
 * - Builds nested shippingAddress object from flat Neon fields
 * - Maps Neon shippingZipCode → Sanity postalCode
 * - Includes _key on all array items (Sanity requirement)
 * - Filters out nullish values via filterNullishValues()
 *
 * @param order - Neon order with User and OrderItem relations loaded
 * @returns Plain object suitable for sanityClient.createOrReplace()
 */
export function mapNeonOrderToSanity(order: NeonOrderWithRelations) {
  const doc = {
    // Dotted id: never readable without a key (lib/sanity-private-ids.ts)
    _id: orderDocId(order.id),
    _type: 'order' as const,
    orderNumber: order.orderNumber,
    userId: order.userId,
    customerEmail: order.User.email,
    total: Number(order.total),
    campaignDiscount: order.campaignDiscount != null ? Number(order.campaignDiscount) : undefined,
    campaignName: order.campaignName ?? undefined,
    status: order.status,
    createdAt: order.createdAt.toISOString(),
    updatedAt: order.updatedAt.toISOString(),

    // Flat shipping fields (1:1 match with Neon)
    shippingFirstName: order.shippingFirstName ?? undefined,
    shippingLastName: order.shippingLastName ?? undefined,
    shippingEmail: order.shippingEmail ?? undefined,
    shippingPhone: order.shippingPhone ?? undefined,
    shippingAddress: order.shippingAddress ?? undefined,
    shippingApartment: order.shippingApartment ?? undefined,
    shippingCity: order.shippingCity ?? undefined,
    shippingState: order.shippingState ?? undefined,
    shippingZipCode: order.shippingZipCode ?? undefined,
    shippingCountry: order.shippingCountry ?? undefined,

    // Fulfillment fields
    deliveryMethod: order.deliveryMethod ?? undefined,
    pickupLocationId: order.pickupLocationId ?? undefined,
    pickupLocationName: order.pickupLocationName ?? undefined,

    // Sales channel (web / pos) and how a POS sale was paid
    channel: order.channel ?? undefined,
    paymentMethod: order.paymentMethod ?? undefined,
    refundedAt: order.refundedAt ? order.refundedAt.toISOString() : undefined,
    posSoldBy: order.posSoldBy ?? undefined,

    // Items array
    items: order.OrderItem.map((item) => ({
      _key: item.id, // Sanity requires _key on array items
      itemId: item.id,
      productId: item.productId,
      name: item.Product.name,
      quantity: item.quantity,
      price: Number(item.price),
      variantId: item.variantId ?? undefined,
      sku: item.ProductVariant?.sku ?? undefined,
      color: item.ProductVariant?.color ?? undefined,
      size: item.ProductVariant?.size ?? undefined,
    })),

    // Optional fields (only include if truthy)
    ...(order.stripePaymentIntentId && { stripePaymentIntentId: order.stripePaymentIntentId }),
    ...(order.User.name && { customerName: order.User.name }),
  };

  // Filter out all nullish values before returning
  return filterNullishValues(doc);
}

/**
 * Writes a mapped order to Sanity, creating it if needed.
 *
 * Only the mapped fields are set, so fields edited in the Studio that aren't
 * in Neon (admin notes, shipping carrier/tracking) survive a re-sync.
 * createOrReplace would wipe them.
 *
 * An order still at its old public id (`order-<id>`) is moved to its private
 * id first, Studio-only fields and all.
 */
export async function upsertOrderInSanity(
  client: SanityClient,
  doc: ReturnType<typeof mapNeonOrderToSanity>
) {
  const { _id, _type, ...fields } = doc;

  await moveDocToId(client, legacyOrderDocId(_id.slice('orders.'.length)), _id);
  await client
    .transaction()
    .createIfNotExists({ _id, _type })
    .patch(_id, (patch) => patch.set(fields))
    .commit();
}
