/**
 * One line per POS step, for following a sale in Netlify's function logs:
 *
 *   [pos] sale.started order=POS-20261214-AB12 method=qr total=89.25 items=2 by=Sam hold=33m
 *   [pos] paid order=POS-20261214-AB12 via=webhook payment=pi_…
 *
 * Search the logs for an order number to see every step of that sale. Never
 * log secrets (client secrets, PINs) or a customer's full email address.
 */
import { formatLogLine, type LogFields } from "@/lib/log-line";

export type PosLogFields = LogFields;

export function formatPosLog(step: string, fields: PosLogFields = {}) {
  return formatLogLine("pos", step, fields);
}

export function posLog(step: string, fields: PosLogFields = {}) {
  console.info(formatPosLog(step, fields));
}

export function posLogError(step: string, fields: PosLogFields, error: unknown) {
  console.error(formatPosLog(step, { ...fields, error: error instanceof Error ? error.message : String(error) }));
}

export function maskEmail(email: string) {
  const at = email.lastIndexOf("@");

  return at > 0 ? `${email[0]}***${email.slice(at)}` : "***";
}
