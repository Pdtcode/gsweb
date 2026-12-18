import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@sanity/client";
import { isValidSignature, SIGNATURE_HEADER_NAME } from "@sanity/webhook";

import prisma from "@/lib/prismaClient";
import { neonOrderIdFromDocId } from "@/lib/sanity-private-ids";

const sanityClient = createClient({
  projectId: "arbp7h2s",
  dataset: "production",
  useCdn: false,
  apiVersion: "2023-05-03",
  token: process.env.SANITY_API_TOKEN,
});

/**
 * Sanity webhook: copies order status changes made in Studio to Neon.
 * Configured in sanity.io/manage → API → Webhooks ("Order status → database"):
 *   filter:     _type == "order" && delta::changedAny(status)
 *   triggers:   update (published documents only)
 *   projection: {_id, _type, "transition": delta::operation(), "changedFields": ["status"], "previousValue": {"status": before().status}}
 *   secret:     same value as SANITY_WEBHOOK_SECRET
 */

// Webhook secret for validation (you'll set this in Sanity webhook config)
const WEBHOOK_SECRET = process.env.SANITY_WEBHOOK_SECRET;

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const signature = request.headers.get(SIGNATURE_HEADER_NAME) ||
                      request.headers.get('x-sanity-signature');

    if (!WEBHOOK_SECRET) {
      console.error("SANITY_WEBHOOK_SECRET not configured");
      return NextResponse.json({ error: "Configuration error" }, { status: 500 });
    }

    if (!signature) {
      return NextResponse.json({ error: "Missing signature" }, { status: 401 });
    }

    if (!(await isValidSignature(body, signature, WEBHOOK_SECRET))) {
      console.error("Invalid webhook signature");
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    }

    const webhook = JSON.parse(body);
    console.log("Received Sanity webhook:", webhook);

    // Only process order documents
    if (webhook._type !== "order") {
      console.log("Ignoring non-order webhook");
      return NextResponse.json({ message: "Not an order webhook" });
    }

    // Only process updates (not creates or deletes)
    if (!webhook.transition || webhook.transition !== "update") {
      console.log("Ignoring non-update webhook");
      return NextResponse.json({ message: "Not an update webhook" });
    }

    // Check if status field was changed
    const statusChanged = webhook.changedFields && 
      webhook.changedFields.some((field: string) => field === "status");

    if (!statusChanged) {
      console.log("Order updated but status unchanged");
      return NextResponse.json({ message: "Status not changed" });
    }

    // Database order id from the Sanity _id ("orders.<id>", or the old "order-<id>")
    const orderId = neonOrderIdFromDocId(webhook._id) ?? "";
    console.log(`Processing status change for order ${orderId}`);

    // Extract transaction time header for stale webhook detection
    const sanityTransactionTime = request.headers.get('sanity-transaction-time');

    // Fetch current order to compare timestamps
    const currentOrder = await prisma.order.findUnique({
      where: { id: orderId },
      select: { id: true, status: true, updatedAt: true }
    });

    if (!currentOrder) {
      return NextResponse.json({ error: "Order not found in database" }, { status: 404 });
    }

    // Reject stale webhooks — prevents out-of-order delivery from overwriting newer data
    if (sanityTransactionTime) {
      const webhookTime = new Date(sanityTransactionTime);
      if (webhookTime < currentOrder.updatedAt) {
        console.log(`Stale webhook ignored: order=${orderId}, webhook=${webhookTime.toISOString()}, db=${currentOrder.updatedAt.toISOString()}`);
        return NextResponse.json({
          message: "Stale webhook ignored",
          reason: "Newer data exists in database",
          webhookTime: webhookTime.toISOString(),
          currentTime: currentOrder.updatedAt.toISOString()
        });
      }
    }

    // Check idempotency key to prevent duplicate processing
    const idempotencyKey = request.headers.get('idempotency-key');

    if (idempotencyKey) {
      try {
        const existingSync = await sanityClient.fetch(
          `*[_type == "syncState" && key == $key][0]`,
          { key: `webhook-status-${idempotencyKey}` }
        );
        if (existingSync?.processed) {
          console.log(`Duplicate webhook detected: ${idempotencyKey}`);
          return NextResponse.json({
            success: true,
            message: "Webhook already processed",
            idempotencyKey
          });
        }
      } catch (error) {
        // Log but don't block processing if idempotency check fails
        console.warn("Idempotency check failed, proceeding:", error);
      }
    }

    // Fetch the updated order from Sanity to get current status
    const sanityOrder = await sanityClient.fetch(
      `*[_type == "order" && _id == $id][0]`,
      { id: webhook._id }
    );

    if (!sanityOrder) {
      console.error(`Order ${webhook._id} not found in Sanity`);
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    // Validate status
    const validStatuses = ['PENDING', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED'] as const;
    const newStatus = validStatuses.includes(sanityOrder.status as any) 
      ? sanityOrder.status as typeof validStatuses[number] 
      : 'PENDING';

    console.log(`Updating order ${orderId} status to: ${newStatus}`);

    // Update order status in database
    try {
      const updatedOrder = await prisma.order.update({
        where: { id: orderId },
        data: { 
          status: newStatus,
          // updatedAt is automatically managed by Prisma
        }
      });

      console.log(`Successfully updated order ${orderId} status to ${updatedOrder.status}`);

      // Create/update webhook sync state in Sanity
      try {
        const webhookSyncState = {
          _type: "syncState",
          _id: "webhook-order-status-sync",
          key: "webhook-order-status",
          lastSyncTime: new Date().toISOString(),
          syncStatus: "success",
          syncStats: {
            updated: 1,
            errors: 0,
            total: 1
          },
          lastOrderId: orderId,
          lastStatus: newStatus
        };

        await sanityClient.createOrReplace(webhookSyncState);
      } catch (error) {
        console.error("Error updating webhook sync state:", error);
        // Don't fail the webhook for this
      }

      // Record idempotency key as processed
      if (idempotencyKey) {
        try {
          await sanityClient.createOrReplace({
            _type: "syncState",
            _id: `webhook-status-${idempotencyKey}`,
            key: `webhook-status-${idempotencyKey}`,
            processed: true,
            processedAt: new Date().toISOString(),
            orderId,
            oldStatus: currentOrder.status,
            newStatus
          });
        } catch (error) {
          console.warn("Idempotency tracking failed:", error);
          // Don't fail the response for tracking issues
        }
      }

      return NextResponse.json({
        success: true,
        orderId,
        oldStatus: webhook.previousValue?.status,
        newStatus,
        message: `Order ${orderId} status updated to ${newStatus}`
      });

    } catch (dbError) {
      console.error(`Failed to update order ${orderId} in database:`, dbError);
      
      // Update sync state with error
      try {
        const webhookSyncState = {
          _type: "syncState",
          _id: "webhook-order-status-sync",
          key: "webhook-order-status",
          lastSyncTime: new Date().toISOString(),
          syncStatus: "failed",
          syncStats: {
            updated: 0,
            errors: 1,
            total: 1
          },
          lastOrderId: orderId,
          lastError: dbError instanceof Error ? dbError.message : "Unknown error"
        };

        await sanityClient.createOrReplace(webhookSyncState);
      } catch (error) {
        console.error("Error updating webhook sync state:", error);
      }

      return NextResponse.json(
        { 
          error: "Database update failed", 
          orderId,
          details: dbError instanceof Error ? dbError.message : "Unknown error"
        },
        { status: 500 }
      );
    }

  } catch (error) {
    console.error("Webhook processing error:", error);
    return NextResponse.json(
      { 
        error: "Webhook processing failed", 
        details: error instanceof Error ? error.message : "Unknown error"
      },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}

export async function GET() {
  return NextResponse.json({ 
    message: "Sanity order status webhook endpoint",
    endpoint: "/api/webhooks/sanity-order-status"
  });
}