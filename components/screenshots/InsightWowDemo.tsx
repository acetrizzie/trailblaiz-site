"use client";

import { useEffect, useState } from "react";

import { brand, demoPx } from "@/lib/screenshot-brand";

import { Typewriter } from "./animations";

/**
 * The "ah-ha moment" demo — separate from the static MockScreens set.
 * Loops: checkmark "Your insight is ready" → a beat of anticipation →
 * the insight itself pops up, fully formed, like unwrapping a gift.
 * Purely presentational; drop it anywhere (marketing hero, App Preview video capture, etc).
 */
const QUOTE =
  "\u201cYou held it together for everyone today \u2014 but you're allowed to be tired too.\u201d";

const READY_HOLD_MS = 1500;
const REVEAL_HOLD_MS = 3200;
const BLANK_MS = 500;

type Stage = "ready" | "revealed";

export function InsightWowDemo({ phoneWidth = 393 }: { phoneWidth?: number }) {
  const [stage, setStage] = useState<Stage>("ready");
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    let t1: ReturnType<typeof setTimeout>;
    let t2: ReturnType<typeof setTimeout>;
    let t3: ReturnType<typeof setTimeout>;

    setStage("ready");
    t1 = setTimeout(() => setStage("revealed"), READY_HOLD_MS);
    t2 = setTimeout(() => setStage("ready"), READY_HOLD_MS + REVEAL_HOLD_MS);
    t3 = setTimeout(
      () => setCycle((c) => c + 1),
      READY_HOLD_MS + REVEAL_HOLD_MS + BLANK_MS,
    );

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [cycle]);

  const isRevealed = stage === "revealed";

  return (
    <div
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden font-sans"
      style={{
        background: `linear-gradient(180deg, ${brand.demoBg[0]} 0%, ${brand.demoBg[1]} 55%, ${brand.demoBg[0]} 100%)`,
        color: brand.text,
        padding: `0 ${demoPx(24, phoneWidth)}px`,
      }}
    >
      {/* Flash burst on the reveal transition — the "unwrap" beat */}
      {isRevealed ? (
        <div
          key={`flash-${cycle}`}
          className="pointer-events-none absolute inset-0 animate-tb-flash"
          style={{
            background: `radial-gradient(circle at 50% 45%, ${brand.violetLight}55 0%, transparent 65%)`,
          }}
        />
      ) : null}

      {!isRevealed ? (
        <div key={`ready-${cycle}`} className="flex flex-col items-center">
          <div className="relative flex items-center justify-center">
            <div
              className="absolute animate-tb-breathe rounded-full"
              style={{
                width: demoPx(110, phoneWidth),
                height: demoPx(110, phoneWidth),
                background: `${brand.violet}22`,
              }}
            />
            <div
              className="animate-tb-scale-in flex items-center justify-center rounded-full border"
              style={{
                width: demoPx(64, phoneWidth),
                height: demoPx(64, phoneWidth),
                borderColor: `${brand.violet}80`,
                background: `${brand.violet}18`,
              }}
            >
              <svg
                width={demoPx(32, phoneWidth)}
                height={demoPx(32, phoneWidth)}
                viewBox="0 0 24 24"
                fill="none"
                stroke={brand.violetLight}
                strokeWidth={2.5}
              >
                <path
                  d="M20 6L9 17l-5-5"
                  style={{
                    strokeDasharray: 24,
                    strokeDashoffset: 24,
                    animation:
                      "tb-draw-check 0.5s 0.3s cubic-bezier(0.65,0,0.35,1) forwards",
                  }}
                />
              </svg>
            </div>
          </div>
          <p
            className="mt-5 animate-tb-fade-up font-bold uppercase tracking-widest"
            style={{
              fontSize: demoPx(14, phoneWidth),
              color: brand.violetLight,
              animationDelay: "480ms",
            }}
          >
            Your insight is ready
          </p>
        </div>
      ) : (
        <div
          key={`reveal-${cycle}`}
          className="flex w-full flex-col items-center"
        >
          <p
            className="mb-4 animate-tb-fade-up font-bold uppercase tracking-widest"
            style={{
              fontSize: demoPx(12, phoneWidth),
              color: brand.violetLight,
            }}
          >
            Today&apos;s Insight
          </p>
          <div
            className="w-full animate-tb-float-up rounded-[22px] border"
            style={{
              background: brand.cardBg,
              borderColor: `${brand.violet}44`,
              padding: demoPx(22, phoneWidth),
              boxShadow: `0 0 ${demoPx(40, phoneWidth)}px ${brand.violet}33`,
            }}
          >
            <p
              className="max-w-full text-center font-semibold leading-snug"
              style={{
                fontSize: demoPx(19, phoneWidth),
                color: brand.text,
                minHeight: demoPx(70, phoneWidth),
              }}
            >
              <Typewriter text={QUOTE} animate startDelay={420} speed={15} />
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              <span
                className="animate-tb-pop-in rounded-full border font-semibold"
                style={{
                  fontSize: demoPx(12, phoneWidth),
                  borderColor: `${brand.violet}80`,
                  color: brand.violetLight,
                  padding: `${demoPx(7, phoneWidth)}px ${demoPx(12, phoneWidth)}px`,
                  animationDelay: "2100ms",
                }}
              >
                One Focus set
              </span>
              <span
                className="animate-tb-pop-in rounded-full border font-semibold"
                style={{
                  fontSize: demoPx(12, phoneWidth),
                  borderColor: `${brand.amber}80`,
                  color: brand.amberText,
                  padding: `${demoPx(7, phoneWidth)}px ${demoPx(12, phoneWidth)}px`,
                  animationDelay: "2300ms",
                }}
              >
                2 tasks captured
              </span>
            </div>
          </div>
        </div>
      )}

      <style>{`@keyframes tb-draw-check { to { stroke-dashoffset: 0; } }`}</style>
    </div>
  );
}
