/** One searchable log line: "[tag] step key=value key=value", empty fields left out. */
export type LogFields = Record<string, string | number | boolean | null | undefined>;

export function formatLogLine(tag: string, step: string, fields: LogFields = {}) {
  const parts = Object.entries(fields)
    .filter(([, value]) => value !== null && value !== undefined && value !== "")
    .map(([key, value]) => `${key}=${formatValue(value!)}`);

  return [`[${tag}]`, step, ...parts].join(" ");
}

function formatValue(value: string | number | boolean) {
  const text = String(value);

  return /^[^\s"=]+$/.test(text) ? text : JSON.stringify(text);
}
