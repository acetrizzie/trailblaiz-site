"use client";

import dynamic from "next/dynamic";

export const SignupCounterLazy = dynamic(
  () => import("@/components/SignupCounter").then((m) => m.SignupCounter),
  {
    ssr: false,
    loading: () => (
      <div
        className="h-[5.5rem] animate-pulse rounded-tb-card border border-border bg-surface-raised"
        aria-hidden
      />
    ),
  },
);
