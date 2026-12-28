/** Cookie/analytics consent for the marketing site (PostHog). */

export const ANALYTICS_CONSENT_KEY = "trailblaiz_analytics_consent";

export type AnalyticsConsent = "accepted" | "declined";

export function getAnalyticsConsent(): AnalyticsConsent | null {
  if (typeof window === "undefined") return null;
  try {
    const v = localStorage.getItem(ANALYTICS_CONSENT_KEY);
    if (v === "accepted" || v === "declined") return v;
    return null;
  } catch {
    return null;
  }
}

export function hasAnalyticsConsent(): boolean {
  return getAnalyticsConsent() === "accepted";
}

export function grantAnalyticsConsent(accepted: boolean): void {
  try {
    localStorage.setItem(
      ANALYTICS_CONSENT_KEY,
      accepted ? "accepted" : "declined",
    );
  } catch {
    /* non-fatal */
  }
}
