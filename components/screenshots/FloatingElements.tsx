import type { CSSProperties } from "react";

import type { Floater } from "@/lib/app-store-screenshots";
import { brand } from "@/lib/screenshot-brand";

type FloatingElementsProps = {
  floaters?: Floater[];
  scale?: number;
};

export function FloatingElements({
  floaters,
  scale = 1,
}: FloatingElementsProps) {
  if (!floaters?.length) return null;

  return (
    <>
      {floaters.map((f, i) => {
        const offset = (f.offset ?? 28) * scale;
        const base: CSSProperties = {
          position: "absolute",
          top: f.top,
          zIndex: 30,
          ...(f.side === "left" ? { left: offset } : { right: offset }),
          transform: `rotate(${f.side === "left" ? -2 : 2}deg)`,
          fontSize: 22 * scale,
          fontWeight: 700,
          letterSpacing: "0.08em",
          whiteSpace: "nowrap",
          textTransform: "uppercase",
        };

        if (f.variant === "badge") {
          return (
            <div
              key={i}
              style={{
                ...base,
                background: brand.cardBg,
                color: brand.violetLight,
                padding: `${12 * scale}px ${20 * scale}px`,
                borderRadius: 14 * scale,
                border: `1px solid ${brand.violet}66`,
                boxShadow: `0 8px 32px rgba(0,0,0,0.35)`,
              }}
            >
              {f.text}
            </div>
          );
        }

        // pill + glass — demo-style chips
        return (
          <div
            key={i}
            style={{
              ...base,
              background:
                f.variant === "glass"
                  ? "rgba(255,255,255,0.08)"
                  : `${brand.violet}22`,
              color: brand.violetLight,
              padding: `${11 * scale}px ${22 * scale}px`,
              borderRadius: 999,
              border: `1px solid ${brand.violet}55`,
              backdropFilter: "blur(10px)",
              boxShadow: `0 8px 28px rgba(0,0,0,0.3)`,
            }}
          >
            {f.text}
          </div>
        );
      })}
    </>
  );
}
