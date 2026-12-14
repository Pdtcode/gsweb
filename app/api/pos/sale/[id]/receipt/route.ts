import { NextResponse } from "next/server";

import { DualSyncService } from "@/lib/dualSyncService";
import { gmailClient } from "@/lib/gmail/gmail-client";
import { prismaWrite } from "@/lib/prismaClient";
import { posErrorResponse, requirePosSession } from "@/lib/pos/http";
import { sendPosReceipt } from "@/lib/pos/receipt";

export const dynamic = "force-dynamic";

// Same sender as the web order emails (lib/services/email-service.ts)
const FROM = process.env.EMAIL_FROM_ADDRESS || "noreply@grailseekers.com";

/** Emails the receipt for a paid sale. Body: { email }. Staff and owner can send. */
export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const denied = await requirePosSession();

  if (denied) return denied;

  try {
    const body = await request.json().catch(() => null);

    return NextResponse.json(
      await sendPosReceipt(
        {
          db: prismaWrite,
          send: async (message) => {
            const result = await gmailClient.sendEmail({ ...message, from: FROM });

            if (!result.success) throw new Error(result.error || "Gmail refused the email");
          },
          onSent: async (orderId) => {
            await DualSyncService.syncExistingOrderToSanity(orderId);
          },
        },
        (await params).id,
        body?.email,
      ),
    );
  } catch (error) {
    return posErrorResponse(error);
  }
}
