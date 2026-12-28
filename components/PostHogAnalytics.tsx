"use client";

import { useEffect } from "react";
import posthog from "posthog-js";

import { hasAnalyticsConsent } from "@/lib/analytics-consent";

const REF_STORAGE_KEY = "trailblaiz_ref";

export function PostHogAnalytics() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (!process.env.NEXT_PUBLIC_POSTHOG_KEY) return;
    if (!hasAnalyticsConsent()) return;

    try {
      const ref = sessionStorage.getItem(REF_STORAGE_KEY);
      if (ref) posthog.register({ referral_code: ref });
    } catch {
      /* non-fatal */
    }

    const onJoined = () => {
      let referralCode: string | undefined;
      try {
        referralCode = sessionStorage.getItem(REF_STORAGE_KEY) ?? undefined;
      } catch {
        /* non-fatal */
      }
      posthog.capture("waitlist_signup", { referral_code: referralCode });
    };

    window.addEventListener("trailblaiz:joined", onJoined);
    return () => window.removeEventListener("trailblaiz:joined", onJoined);
  }, []);

  return null;
}
