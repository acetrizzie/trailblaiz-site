/** Strip control chars and newlines to prevent log injection. */
export function sanitizeLogValue(value: unknown, maxLen = 200): string {
  const str = String(value ?? "")
    .replace(/[\x00-\x1f\x7f]/g, "")
    .slice(0, maxLen);
  return str;
}

/** Redact email for logs: keep domain hint, mask local part. */
export function redactEmail(email: string): string {
  const at = email.indexOf("@");
  if (at <= 0) return "[invalid-email]";
  const local = email.slice(0, at);
  const domain = email.slice(at + 1);
  const masked =
    local.length <= 2 ? "*".repeat(local.length) : `${local[0]}***${local.at(-1)}`;
  return `${masked}@${domain}`;
}
