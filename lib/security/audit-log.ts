import { redactEmail, sanitizeLogValue } from "./log";

export type SecurityEvent =
  | "subscribe_success"
  | "subscribe_validation_failed"
  | "subscribe_rate_limited"
  | "subscribe_origin_rejected"
  | "subscribe_honeypot"
  | "subscribe_kit_error";

/** Structured security event logging (stdout; no secrets). */
export function logSecurityEvent(
  event: SecurityEvent,
  details: Record<string, unknown> = {},
): void {
  const safe: Record<string, unknown> = { event, ts: new Date().toISOString() };
  for (const [key, value] of Object.entries(details)) {
    if (key === "email" && typeof value === "string") {
      safe[key] = redactEmail(value);
    } else {
      safe[key] = sanitizeLogValue(value);
    }
  }
  console.warn("[security]", JSON.stringify(safe));
}
