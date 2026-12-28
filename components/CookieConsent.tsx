"use client";

import { useEffect, useState } from "react";

import { grantAnalyticsConsent, hasAnalyticsConsent } from "@/lib/analytics-consent";
import { siteConfig } from "@/lib/site";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(!hasAnalyticsConsent());
  }, []);

  useEffect(() => {
    if (!visible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setVisible(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="true" aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-modal border-t border-border bg-ink-950/95 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] shadow-tb-elevated backdrop-blur sm:p-5 sm:pb-[max(1.25rem,env(safe-area-inset-bottom))]"
    >
      <div className="mx-auto flex w-full max-w-content flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-2xl text-sm leading-relaxed text-secondary">
          We use analytics cookies (PostHog) to understand how visitors use this
          site. See our{" "}
          <a href={siteConfig.privacyUrl} className="underline hover:text-primary">
            Privacy Policy
          </a>
          .
        </p>
        <div className="flex shrink-0 flex-wrap gap-2">
          <button
            type="button"
            className="tb-btn min-h-11 rounded-tb-pill border border-border-strong px-4 py-2.5 text-sm font-medium text-secondary hover:border-white/30 hover:text-primary"
            onClick={() => {
              grantAnalyticsConsent(false);
              setVisible(false);
            }}
          >
            Decline
          </button>
          <button
            type="button"
            className="tb-btn min-h-11 rounded-tb-pill bg-accent-strong px-4 py-2.5 text-sm font-semibold text-primary hover:bg-accent"
            onClick={() => {
              grantAnalyticsConsent(true);
              setVisible(false);
              window.location.reload();
            }}
          >
            Accept analytics
          </button>
        </div>
      </div>
    </div>
  );
}
