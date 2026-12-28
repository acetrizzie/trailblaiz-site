import type { ReactNode } from "react";

import { brand } from "@/lib/screenshot-brand";

export type BrandBackground = "ink" | "violet" | "indigo";

const BACKGROUNDS: Record<BrandBackground, string> = {
  /** Landing page — radial violet + subtle cyan on ink */
  ink: `radial-gradient(1200px 800px at 70% 10%, rgba(168, 85, 247, 0.28), transparent 60%),
    radial-gradient(900px 700px at 10% 30%, rgba(56, 189, 248, 0.12), transparent 55%),
    ${brand.ink}`,
  violet: `radial-gradient(1000px 700px at 60% 15%, rgba(168, 85, 247, 0.38), transparent 58%),
    radial-gradient(800px 600px at 20% 80%, rgba(124, 58, 237, 0.22), transparent 55%),
    ${brand.ink}`,
  indigo: `radial-gradient(1000px 700px at 55% 12%, rgba(79, 70, 229, 0.32), transparent 58%),
    radial-gradient(800px 600px at 15% 75%, rgba(168, 85, 247, 0.18), transparent 55%),
    ${brand.ink}`,
};

export function ScreenshotBackground({
  variant,
  children,
}: {
  variant: BrandBackground;
  children: ReactNode;
}) {
  return (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{ background: BACKGROUNDS[variant] }}
    >
      {/* Violet spotlight behind phone zone */}
      <div
        className="pointer-events-none absolute left-1/2 -translate-x-1/2"
        style={{
          bottom: "0%",
          width: "100%",
          height: "58%",
          background: `radial-gradient(ellipse at 50% 80%, ${brand.violet}33 0%, transparent 68%)`,
        }}
      />
      {children}
    </div>
  );
}
