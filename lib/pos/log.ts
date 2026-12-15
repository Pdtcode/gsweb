/**
 * One line per POS step, for following a sale in Netlify's function logs:
 *
 *   [pos] sale.started order=POS-20261214-AB12 method=qr total=89.25 items=2 by=Sam hold=33m
 *   [pos] paid order=POS-20261214-AB12 via=webhook payment=pi_…
 *
 * Search the logs for an order number to see every step of that sale. Never
 * log secrets (client secrets, PINs) or a customer's full email address.
 */
export type PosLogFields = Record<string, string | number | boolean | null | undefined>;

export function formatPosLog(step: string, fields: PosLogFields = {}) {
  const parts = Object.entries(fields)
    .filter(([, value]) => value !== null && value !== undefined && value !== "")
    .map(([key, value]) => `${key}=${formatValue(value!)}`);

  return ["[pos]", step, ...parts].join(" ");
}

function formatValue(value: string | number | boolean) {
  const text = String(value);

  return /^[^\s"=]+$/.test(text) ? text : JSON.stringify(text);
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
