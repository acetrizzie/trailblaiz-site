import type { ReactNode } from "react";

import type { ScreenshotLayout } from "@/lib/app-store-screenshots";
import { brand, PHONE_DISPLAY_WIDTH } from "@/lib/screenshot-brand";

type PhoneFrameProps = {
  children: ReactNode;
  layout?: ScreenshotLayout;
  /** Display width in px on the export canvas */
  width?: number;
};

export function PhoneFrame({
  children,
  layout = "phone-center",
  width = PHONE_DISPLAY_WIDTH,
}: PhoneFrameProps) {
  const layoutStyles: Record<ScreenshotLayout, string> = {
    "phone-center": "",
    "phone-tilt": "-rotate-[3deg]",
    "phone-float": "rotate-[2deg]",
    "phone-hero": "",
  };

  const screenH = Math.round(width * (852 / 393));
  const bezel = 12;
  const radius = Math.round(width * 0.122);

  return (
    <div
      className={`relative ${layoutStyles[layout]}`}
      style={{ width: width + bezel * 2 }}
    >
      <div
        className="pointer-events-none absolute left-1/2 top-[20%] -translate-x-1/2 rounded-full"
        style={{
          width: width * 0.9,
          height: width * 0.7,
          background: `radial-gradient(circle, ${brand.violet}38 0%, transparent 70%)`,
          filter: "blur(32px)",
        }}
      />

      <div
        style={{
          width: width + bezel * 2,
          height: screenH + bezel * 2,
          borderRadius: radius,
          padding: bezel,
          background:
            "linear-gradient(165deg, #3a3a40 0%, #1c1c22 45%, #101014 100%)",
          boxShadow: `
            0 0 0 1px rgba(255,255,255,0.18),
            0 0 0 3px ${brand.violet}28,
            0 28px 70px rgba(0,0,0,0.5)
          `,
        }}
      >
        <div
          className="relative overflow-hidden"
          style={{
            width,
            height: screenH,
            borderRadius: radius - bezel,
            background: brand.demoBg[0],
          }}
        >
          {/* Dynamic island — proportional to real iPhone */}
          <div
            className="absolute left-1/2 z-20 -translate-x-1/2 rounded-full bg-black"
            style={{
              top: Math.round(width * 0.028),
              width: Math.round(width * 0.28),
              height: Math.round(width * 0.082),
            }}
          />
          <div className="absolute inset-0 overflow-hidden">{children}</div>
          <div
            className="absolute bottom-2 left-1/2 z-20 -translate-x-1/2 rounded-full bg-white/25"
            style={{
              width: Math.round(width * 0.34),
              height: Math.round(width * 0.012),
            }}
          />
        </div>
      </div>
    </div>
  );
}

export { PHONE_DISPLAY_WIDTH };
