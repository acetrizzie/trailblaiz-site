"use client";

import { useEffect } from "react";

import { UNSTUCK_REDIRECT_TARGET } from "./redirect-target";

export function UnstuckRedirect() {
  useEffect(() => {
    window.location.replace(UNSTUCK_REDIRECT_TARGET);
  }, []);

  return (
    <main id="main-content" className="min-h-dvh px-4 py-12 sm:py-16">
      <div className="mx-auto max-w-2xl">
        <a
          href={UNSTUCK_REDIRECT_TARGET}
          className="text-lg font-semibold text-primary underline decoration-white/30 underline-offset-4 hover:decoration-white/70"
        >
          Get the free guide
        </a>
      </div>
    </main>
  );
}
