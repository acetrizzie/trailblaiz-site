"use client";

import { InsightWowDemo } from "@/components/screenshots/InsightWowDemo";
import { PhoneFrame } from "@/components/screenshots/PhoneFrame";

const PHONE_WIDTH = 360;

export default function InsightWowPage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-3xl flex-col items-center justify-center px-6 py-16">
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-violet-400/80">
        The Ah-Ha Moment
      </p>
      <h1 className="mt-2 text-center text-2xl font-bold tracking-tight">
        Insight Ready → Insight Pops Up
      </h1>
      <p className="mt-3 max-w-md text-center text-sm leading-relaxed text-white/55">
        Loops automatically. This is the &ldquo;wow&rdquo; beat — separate from
        the static App Store set — meant for the homepage hero, an App Preview
        video capture, or a paid ad.
      </p>
      <div className="mt-10">
        <PhoneFrame width={PHONE_WIDTH}>
          <InsightWowDemo phoneWidth={PHONE_WIDTH} />
        </PhoneFrame>
      </div>
    </main>
  );
}
