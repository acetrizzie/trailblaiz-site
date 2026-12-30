"use client";

import { useEffect } from "react";

import { buildNewsletterTarget } from "./redirect-target";

export function NewsletterRedirect() {
  useEffect(() => {
    window.location.replace(buildNewsletterTarget(window.location.search));
  }, []);

  return (
    <main id="main-content" className="min-h-dvh px-4 py-12 sm:py-16">
      <div className="mx-auto max-w-2xl">
        <a
          href="/#signup"
          className="text-lg font-semibold text-primary underline decoration-white/30 underline-offset-4 hover:decoration-white/70"
        >
          Go to the Trailblaiz newsletter signup
        </a>
      </div>
    </main>
  );
}
