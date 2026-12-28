"use client";

import type { ReactNode } from "react";

import type { MockScreenId } from "@/lib/app-store-screenshots";
import { brand, demoPx } from "@/lib/screenshot-brand";

import { AnimatedRing, ConfettiBurst, CountUp, Typewriter } from "./animations";

export const SCENE_LABELS: Partial<Record<MockScreenId, string>> = {
  "today-idle": "VOICE CAPTURE",
  recording: "VOICE CAPTURE",
  "insight-ready": "INSIGHT READY",
  "insights-daily": "DAILY INSIGHT",
  "next-move": "YOUR NEXT MOVE",
  pattern: "AI INSIGHTS",
  ask: "ASK YOUR JOURNAL",
  "open-loops": "OPEN LOOPS",
  identity: "IDENTITY ALIGNMENT",
  "trail-map": "WEEKLY WRAPPED",
  growth: "GROWTH",
  "whats-changing": "WHAT'S CHANGING",
  "weekly-report": "WEEKLY INSIGHTS",
  action: "ACTION",
  transformation: "TRANSFORMATION",
  milestone: "MILESTONE REACHED",
  breathwork: "BREATHWORK",
};

/** Content-only shell — marketing headline lives above the phone frame */
function ContentShell({
  scene,
  phoneWidth,
  animate,
  hero = false,
  children,
}: {
  scene: MockScreenId;
  phoneWidth: number;
  animate: boolean;
  hero?: boolean;
  children: ReactNode;
}) {
  const label = SCENE_LABELS[scene] ?? "";

  return (
    <div
      className="flex h-full w-full flex-col font-sans"
      style={{
        background: `linear-gradient(180deg, ${brand.demoBg[0]} 0%, ${brand.demoBg[1]} 55%, ${brand.demoBg[0]} 100%)`,
        color: brand.text,
      }}
    >
      {label && !hero ? (
        <div
          className={`flex shrink-0 items-center justify-center gap-2 ${animate ? "animate-tb-fade-up" : ""}`}
          style={{ paddingTop: demoPx(56, phoneWidth) }}
        >
          <span
            className={`rounded-full ${animate ? "animate-tb-breathe" : ""}`}
            style={{
              width: demoPx(5, phoneWidth),
              height: demoPx(5, phoneWidth),
              background: brand.violet,
            }}
          />
          <span
            className="font-bold uppercase tracking-[0.14em]"
            style={{
              fontSize: demoPx(11, phoneWidth),
              color: brand.violetLight,
            }}
          >
            {label}
          </span>
        </div>
      ) : null}
      <div
        className="flex flex-1 flex-col items-center justify-center"
        style={{
          padding: hero
            ? `${demoPx(32, phoneWidth)}px ${demoPx(16, phoneWidth)}px ${demoPx(32, phoneWidth)}px`
            : `0 ${demoPx(24, phoneWidth)}px ${demoPx(48, phoneWidth)}px`,
        }}
      >
        {children}
      </div>
    </div>
  );
}

/** Large marketing card — dominant hero element with purple glow */
function HeroCard({
  phoneWidth,
  animate,
  delay = 80,
  glow = true,
  children,
}: {
  phoneWidth: number;
  animate: boolean;
  delay?: number;
  glow?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={`relative w-full rounded-[24px] border ${animate ? "animate-tb-fade-up" : ""}`}
      style={{
        background: `linear-gradient(165deg, rgba(124,58,237,0.12) 0%, ${brand.cardBg} 40%, ${brand.cardBg} 100%)`,
        borderColor: `${brand.violetDeep}44`,
        padding: demoPx(28, phoneWidth),
        maxWidth: "100%",
        boxShadow: glow
          ? `0 0 ${demoPx(40, phoneWidth)}px ${brand.violetDeep}33, 0 ${demoPx(16, phoneWidth)}px ${demoPx(32, phoneWidth)}px rgba(0,0,0,0.35)`
          : undefined,
        animationDelay: animate ? `${delay}ms` : undefined,
      }}
    >
      {children}
    </div>
  );
}

function Card({
  phoneWidth,
  animate,
  delay = 80,
  children,
}: {
  phoneWidth: number;
  animate: boolean;
  delay?: number;
  children: ReactNode;
}) {
  return (
    <div
      className={`w-full rounded-[20px] border ${animate ? "animate-tb-fade-up" : ""}`}
      style={{
        background: brand.cardBg,
        borderColor: brand.cardBorder,
        padding: demoPx(22, phoneWidth),
        maxWidth: "100%",
        animationDelay: animate ? `${delay}ms` : undefined,
      }}
    >
      {children}
    </div>
  );
}

function MicIcon({ size, color = "#FFF" }: { size: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M12 14a3 3 0 003-3V5a3 3 0 10-6 0v6a3 3 0 003 3z" />
      <path d="M19 11a1 1 0 10-2 0 5 5 0 01-10 0 1 1 0 10-2 0 7 7 0 006 6.92V21H9a1 1 0 100 2h6a1 1 0 100-2h-2v-3.08A7 7 0 0019 11z" />
    </svg>
  );
}

/** SVG trend line for pattern / growth charts */
function TrendLine({
  phoneWidth,
  points,
  color = brand.violetLight,
  fill = true,
}: {
  phoneWidth: number;
  points: number[];
  color?: string;
  fill?: boolean;
}) {
  const w = demoPx(280, phoneWidth);
  const h = demoPx(80, phoneWidth);
  const pad = demoPx(4, phoneWidth);
  const max = Math.max(...points);
  const min = Math.min(...points);
  const range = max - min || 1;
  const coords = points.map((p, i) => {
    const x = pad + (i / (points.length - 1)) * (w - pad * 2);
    const y = h - pad - ((p - min) / range) * (h - pad * 2);
    return `${x},${y}`;
  });
  const linePath = `M ${coords.join(" L ")}`;
  const areaPath = `${linePath} L ${w - pad},${h - pad} L ${pad},${h - pad} Z`;

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="w-full">
      {fill ? (
        <path d={areaPath} fill={`${color}22`} stroke="none" />
      ) : null}
      <path
        d={linePath}
        fill="none"
        stroke={color}
        strokeWidth={demoPx(3, phoneWidth)}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {points.map((p, i) => {
        const x = pad + (i / (points.length - 1)) * (w - pad * 2);
        const y = h - pad - ((p - min) / range) * (h - pad * 2);
        return (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={demoPx(4, phoneWidth)}
            fill={color}
          />
        );
      })}
    </svg>
  );
}

/** Weekly bar chart */
function BarChart({
  phoneWidth,
  values,
  color = brand.violetLight,
}: {
  phoneWidth: number;
  values: number[];
  color?: string;
}) {
  const max = Math.max(...values);
  const barW = demoPx(28, phoneWidth);
  const gap = demoPx(10, phoneWidth);
  const maxH = demoPx(72, phoneWidth);

  return (
    <div
      className="flex items-end justify-center"
      style={{ gap, height: maxH + demoPx(8, phoneWidth) }}
    >
      {values.map((v, i) => (
        <div
          key={i}
          className="rounded-t-md"
          style={{
            width: barW,
            height: Math.max(demoPx(8, phoneWidth), (v / max) * maxH),
            background: `linear-gradient(180deg, ${color} 0%, ${brand.violetDeep}88 100%)`,
            opacity: i === values.length - 1 ? 1 : 0.55 + i * 0.08,
          }}
        />
      ))}
    </div>
  );
}

type MockProps = { phoneWidth: number; animate?: boolean };

/* ─── Screen 1: Voice Capture — massive mic + waveform ─── */

export function MockRecording({ phoneWidth, animate = true }: MockProps) {
  const bars = [
    0.35, 0.65, 0.45, 0.85, 0.55, 0.75, 0.4, 0.9, 0.6, 0.8, 0.5, 0.7, 0.95,
    0.55, 0.75, 0.45, 0.85, 0.6, 0.7, 0.5, 0.8, 0.65, 0.45, 0.9, 0.55, 0.75,
    0.6, 0.85, 0.5, 0.7, 0.4, 0.8,
  ];
  const micSize = demoPx(220, phoneWidth);
  const iconSize = demoPx(88, phoneWidth);

  return (
    <ContentShell scene="recording" phoneWidth={phoneWidth} animate={animate} hero>
      <div
        className="relative flex w-full flex-col items-center"
        style={{ minHeight: "62%" }}
      >
        {/* Waveform — hero width */}
        <div
          className="mb-6 flex w-full items-center justify-center"
          style={{
            height: demoPx(100, phoneWidth),
            gap: demoPx(3, phoneWidth),
          }}
        >
          {bars.map((v, i) => (
            <div
              key={i}
              className={`rounded-full ${animate ? "animate-tb-wave" : ""}`}
              style={{
                width: demoPx(5, phoneWidth),
                height: Math.max(
                  demoPx(6, phoneWidth),
                  v * demoPx(92, phoneWidth),
                ),
                background: `linear-gradient(180deg, ${brand.violetLight} 0%, ${brand.violetDeep} 100%)`,
                transformOrigin: "center",
                animationDuration: animate
                  ? `${0.5 + (i % 5) * 0.1}s`
                  : undefined,
                animationDelay: animate ? `${(i % 7) * 40}ms` : undefined,
              }}
            />
          ))}
        </div>

        {/* Massive glowing mic */}
        <div
          className="relative flex items-center justify-center"
          style={{ width: micSize, height: micSize }}
        >
          <div
            className={`absolute rounded-full ${animate ? "animate-tb-breathe" : ""}`}
            style={{
              width: micSize * 1.35,
              height: micSize * 1.35,
              background: `radial-gradient(circle, ${brand.violetDeep}55 0%, transparent 70%)`,
            }}
          />
          <div
            className={`absolute rounded-full ${animate ? "animate-tb-breathe" : ""}`}
            style={{
              width: micSize * 1.15,
              height: micSize * 1.15,
              border: `2px solid ${brand.violet}55`,
              animationDelay: animate ? "-0.5s" : undefined,
            }}
          />
          <div
            className={`flex items-center justify-center rounded-full ${animate ? "animate-tb-scale-in" : ""}`}
            style={{
              width: micSize,
              height: micSize,
              background: `linear-gradient(155deg, ${brand.violetDeep} 0%, ${brand.indigo} 100%)`,
              boxShadow: `0 0 ${demoPx(60, phoneWidth)}px ${brand.violet}99, 0 0 ${demoPx(120, phoneWidth)}px ${brand.violetDeep}44`,
            }}
          >
            <MicIcon size={iconSize} />
          </div>
        </div>

        {/* Minimal recording indicator */}
        <div
          className={`mt-8 flex items-center gap-2 rounded-full border ${animate ? "animate-tb-fade-up" : ""}`}
          style={{
            borderColor: `${brand.red}55`,
            background: `${brand.red}15`,
            padding: `${demoPx(10, phoneWidth)}px ${demoPx(18, phoneWidth)}px`,
            animationDelay: animate ? "400ms" : undefined,
          }}
        >
          <span
            className={`rounded-full bg-red-500 ${animate ? "animate-tb-blink" : ""}`}
            style={{
              width: demoPx(10, phoneWidth),
              height: demoPx(10, phoneWidth),
            }}
          />
          <span
            className="font-bold text-red-400"
            style={{ fontSize: demoPx(15, phoneWidth) }}
          >
            Recording
          </span>
        </div>
      </div>
    </ContentShell>
  );
}

/* ─── Screen 2: AI Insights — one dominant pattern card ─── */

export function MockPattern({ phoneWidth, animate = true }: MockProps) {
  const theme = "Decision Paralysis";
  const insight =
    "You've circled the same pricing decision four times this month.";

  return (
    <ContentShell scene="pattern" phoneWidth={phoneWidth} animate={animate} hero>
      <HeroCard phoneWidth={phoneWidth} animate={animate}>
        {/* Large icon + confidence */}
        <div className="flex items-start justify-between">
          <div
            className={`flex items-center justify-center rounded-2xl ${animate ? "animate-tb-pop-in" : ""}`}
            style={{
              width: demoPx(64, phoneWidth),
              height: demoPx(64, phoneWidth),
              background: `${brand.amber}22`,
              border: `1px solid ${brand.amber}44`,
              animationDelay: animate ? "200ms" : undefined,
            }}
          >
            <svg
              width={demoPx(36, phoneWidth)}
              height={demoPx(36, phoneWidth)}
              viewBox="0 0 24 24"
              fill="none"
              stroke={brand.amberText}
              strokeWidth={2}
            >
              <path d="M12 2a7 7 0 017 7c0 2.5-1.2 4.7-3 6.1V18a1 1 0 01-1 1h-2a1 1 0 01-1-1v-2.9A7 7 0 0112 2z" />
              <path d="M9 21h6M10 18h4" />
            </svg>
          </div>
          <span
            className={`rounded-full font-bold ${animate ? "animate-tb-pop-in" : ""}`}
            style={{
              fontSize: demoPx(13, phoneWidth),
              background: `${brand.violetDeep}33`,
              color: brand.violetLight,
              padding: `${demoPx(6, phoneWidth)}px ${demoPx(14, phoneWidth)}px`,
              animationDelay: animate ? "350ms" : undefined,
            }}
          >
            4× this month
          </span>
        </div>

        {/* Recurring theme — large */}
        <p
          className={`mt-5 font-extrabold uppercase tracking-wide ${animate ? "animate-tb-fade-up" : ""}`}
          style={{
            fontSize: demoPx(14, phoneWidth),
            color: brand.amberText,
            animationDelay: animate ? "450ms" : undefined,
          }}
        >
          {theme}
        </p>
        <p
          className="mt-3 font-bold leading-snug"
          style={{
            fontSize: demoPx(22, phoneWidth),
            color: brand.text,
            minHeight: demoPx(56, phoneWidth),
          }}
        >
          <Typewriter
            text={insight}
            animate={animate}
            startDelay={600}
            speed={18}
          />
        </p>

        {/* Trend visualization */}
        <div
          className={`mt-6 ${animate ? "animate-tb-fade-up" : ""}`}
          style={{ animationDelay: animate ? "1800ms" : undefined }}
        >
          <p
            className="mb-3 font-bold uppercase tracking-wider"
            style={{
              fontSize: demoPx(11, phoneWidth),
              color: brand.textSecondary,
            }}
          >
            Recurrence trend
          </p>
          <TrendLine
            phoneWidth={phoneWidth}
            points={[1, 1, 2, 1, 3, 2, 4]}
            color={brand.amberText}
          />
        </div>

        {/* Confidence indicator */}
        <div
          className={`mt-5 flex items-center gap-3 rounded-xl border ${animate ? "animate-tb-fade-up" : ""}`}
          style={{
            borderColor: `${brand.green}44`,
            background: `${brand.green}12`,
            padding: `${demoPx(12, phoneWidth)}px ${demoPx(16, phoneWidth)}px`,
            animationDelay: animate ? "2100ms" : undefined,
          }}
        >
          <svg
            width={demoPx(20, phoneWidth)}
            height={demoPx(20, phoneWidth)}
            viewBox="0 0 24 24"
            fill="none"
            stroke={brand.greenLight}
            strokeWidth={2.5}
          >
            <path d="M20 6L9 17l-5-5" />
          </svg>
          <span
            className="font-semibold"
            style={{ fontSize: demoPx(14, phoneWidth), color: brand.greenLight }}
          >
            High confidence · Based on 12 entries
          </span>
        </div>
      </HeroCard>
    </ContentShell>
  );
}

/* ─── Screen 3: Growth — one dashboard, large score + graph ─── */

export function MockGrowth({ phoneWidth, animate = true }: MockProps) {
  const ringSize = demoPx(72, phoneWidth);

  return (
    <ContentShell scene="growth" phoneWidth={phoneWidth} animate={animate} hero>
      <HeroCard phoneWidth={phoneWidth} animate={animate}>
        {/* Large growth score */}
        <div className="text-center">
          <p
            className={`font-bold uppercase tracking-[0.2em] ${animate ? "animate-tb-fade-up" : ""}`}
            style={{
              fontSize: demoPx(12, phoneWidth),
              color: brand.violetLight,
              animationDelay: animate ? "150ms" : undefined,
            }}
          >
            Growth Score
          </p>
          <p
            className="font-black leading-none"
            style={{
              fontSize: demoPx(72, phoneWidth),
              color: brand.text,
              marginTop: demoPx(8, phoneWidth),
            }}
          >
            <CountUp
              to={87}
              animate={animate}
              startDelay={300}
              duration={1200}
            />
          </p>
          <p
            className={`mt-2 font-semibold ${animate ? "animate-tb-fade-up" : ""}`}
            style={{
              fontSize: demoPx(16, phoneWidth),
              color: brand.greenLight,
              animationDelay: animate ? "800ms" : undefined,
            }}
          >
            ↑ 12 pts this month
          </p>
        </div>

        {/* Large trend graph */}
        <div
          className={`mt-6 ${animate ? "animate-tb-fade-up" : ""}`}
          style={{ animationDelay: animate ? "900ms" : undefined }}
        >
          <TrendLine
            phoneWidth={phoneWidth}
            points={[62, 68, 65, 74, 71, 79, 83, 87]}
            color={brand.violetLight}
          />
        </div>

        {/* Identity + momentum row */}
        <div
          className={`mt-6 flex items-center justify-between gap-4 ${animate ? "animate-tb-fade-up" : ""}`}
          style={{ animationDelay: animate ? "1100ms" : undefined }}
        >
          <div className="flex items-center gap-3">
            <div className="relative" style={{ width: ringSize, height: ringSize }}>
              <AnimatedRing
                size={ringSize}
                stroke={demoPx(6, phoneWidth)}
                progress={0.83}
                color={brand.violetLight}
                animate={animate}
                startDelay={1200}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span
                  className="font-extrabold"
                  style={{ fontSize: demoPx(18, phoneWidth), color: brand.text }}
                >
                  83%
                </span>
              </div>
            </div>
            <div>
              <p
                className="font-bold"
                style={{ fontSize: demoPx(14, phoneWidth), color: brand.text }}
              >
                Identity
              </p>
              <p
                style={{
                  fontSize: demoPx(12, phoneWidth),
                  color: brand.textSecondary,
                }}
              >
                Present Father
              </p>
            </div>
          </div>
          <div
            className="rounded-2xl border text-center"
            style={{
              borderColor: `${brand.indigoLight}44`,
              background: `${brand.indigo}18`,
              padding: `${demoPx(12, phoneWidth)}px ${demoPx(20, phoneWidth)}px`,
            }}
          >
            <p
              className="font-extrabold"
              style={{ fontSize: demoPx(28, phoneWidth), color: brand.indigoLight }}
            >
              14
            </p>
            <p
              style={{
                fontSize: demoPx(11, phoneWidth),
                color: brand.textSecondary,
              }}
            >
              day streak
            </p>
          </div>
        </div>
      </HeroCard>
    </ContentShell>
  );
}

const WHATS_CHANGING_DEMO_LINES = [
  "Last week you said you weren't ready to share it yet.",
  "Today you're planning the beta — and you sound different about it.",
  "That's forward motion. Trailblaiz connects the dots.",
];

export function MockWhatsChanging({ phoneWidth, animate = true }: MockProps) {
  return (
    <ContentShell scene="whats-changing" phoneWidth={phoneWidth} animate={animate}>
      <div
        className="flex w-full flex-col"
        style={{ gap: demoPx(18, phoneWidth), paddingTop: demoPx(8, phoneWidth) }}
      >
        <div className={animate ? "animate-tb-fade-up" : ""}>
          <p
            className="font-extrabold"
            style={{ fontSize: demoPx(26, phoneWidth), color: brand.text, letterSpacing: "-0.02em" }}
          >
            Trailblaiz
          </p>
          <p
            style={{ fontSize: demoPx(13, phoneWidth), color: brand.textSecondary, marginTop: demoPx(4, phoneWidth) }}
          >
            touched Mar 18 · ongoing
          </p>
        </div>

        <div
          className={animate ? "animate-tb-fade-up" : ""}
          style={{ animationDelay: animate ? "120ms" : undefined }}
        >
          <p
            className="font-bold uppercase tracking-wider"
            style={{ fontSize: demoPx(11, phoneWidth), color: brand.textSecondary }}
          >
            What&apos;s happening
          </p>
          <div
            className="mt-2 rounded-2xl border"
            style={{
              borderColor: brand.cardBorder,
              background: brand.cardBg,
              padding: demoPx(16, phoneWidth),
            }}
          >
            <p
              className="leading-relaxed"
              style={{ fontSize: demoPx(16, phoneWidth), color: brand.text }}
            >
              You&apos;re building in public again — the tone shifted from protecting to sharing.
            </p>
          </div>
        </div>

        <div
          className={animate ? "animate-tb-fade-up" : ""}
          style={{ animationDelay: animate ? "240ms" : undefined }}
        >
          <p
            className="font-bold uppercase tracking-wider"
            style={{ fontSize: demoPx(11, phoneWidth), color: brand.violetLight }}
          >
            What&apos;s changing
          </p>
          <div className="mt-3 flex flex-col" style={{ gap: demoPx(10, phoneWidth) }}>
            {WHATS_CHANGING_DEMO_LINES.map((line, i) => (
              <p
                key={line}
                className={animate ? "animate-tb-fade-up" : ""}
                style={{
                  fontSize: demoPx(16, phoneWidth),
                  fontWeight: 600,
                  color: brand.text,
                  lineHeight: 1.5,
                  animationDelay: animate ? `${320 + i * 120}ms` : undefined,
                }}
              >
                {line}
              </p>
            ))}
          </div>
        </div>
      </div>
    </ContentShell>
  );
}

/* ─── Screen 4: Open Loops — one large prioritized card ─── */

const OPEN_LOOPS = [
  {
    text: "Should I hire now or wait until Q4?",
    tag: "Decision",
    priority: "High",
    tagColor: brand.indigoLight,
  },
  {
    text: "Marcus proposal — block time or delegate?",
    tag: "Goal",
    priority: "Medium",
    tagColor: brand.greenLight,
  },
  {
    text: "Why do I keep avoiding the investor call?",
    tag: "Open Loop",
    priority: "High",
    tagColor: brand.violetLight,
  },
];

export function MockOpenLoops({ phoneWidth, animate = true }: MockProps) {
  return (
    <ContentShell scene="open-loops" phoneWidth={phoneWidth} animate={animate} hero>
      <HeroCard phoneWidth={phoneWidth} animate={animate}>
        <p
          className={`font-extrabold uppercase tracking-[0.18em] ${animate ? "animate-tb-fade-up" : ""}`}
          style={{
            fontSize: demoPx(13, phoneWidth),
            color: brand.violetLight,
            animationDelay: animate ? "150ms" : undefined,
          }}
        >
          3 open loops
        </p>

        <div className="mt-5 flex flex-col" style={{ gap: demoPx(16, phoneWidth) }}>
          {OPEN_LOOPS.map((loop, i) => (
            <div
              key={loop.text}
              className={`rounded-2xl border ${animate ? "animate-tb-fade-up" : ""}`}
              style={{
                borderColor: brand.cardBorder,
                background: "rgba(255,255,255,0.03)",
                padding: demoPx(18, phoneWidth),
                animationDelay: animate ? `${300 + i * 180}ms` : undefined,
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className="rounded-full font-bold uppercase"
                  style={{
                    fontSize: demoPx(10, phoneWidth),
                    background: `${loop.tagColor}22`,
                    color: loop.tagColor,
                    padding: `${demoPx(4, phoneWidth)}px ${demoPx(10, phoneWidth)}px`,
                  }}
                >
                  {loop.tag}
                </span>
                <span
                  className="font-bold"
                  style={{
                    fontSize: demoPx(11, phoneWidth),
                    color:
                      loop.priority === "High" ? brand.amberText : brand.textSecondary,
                  }}
                >
                  {loop.priority}
                </span>
              </div>
              <p
                className="mt-3 font-semibold leading-snug"
                style={{
                  fontSize: demoPx(16, phoneWidth),
                  color: brand.text,
                }}
              >
                {loop.text}
              </p>
            </div>
          ))}
        </div>
      </HeroCard>
    </ContentShell>
  );
}

/* ─── Screen 5: Ask — conversation dominates ─── */

const ASK_ANSWER =
  'Mostly the back-to-back calls Tuesday and Wednesday, and the Marcus proposal you kept pushing to "after this next thing."';

export function MockAsk({ phoneWidth, animate = true }: MockProps) {
  return (
    <ContentShell scene="ask" phoneWidth={phoneWidth} animate={animate} hero>
      <div className="flex w-full flex-col" style={{ gap: demoPx(16, phoneWidth) }}>
        {/* User question — large bubble */}
        <div
          className={`ml-auto max-w-[90%] rounded-3xl rounded-br-md ${animate ? "animate-tb-fade-up" : ""}`}
          style={{
            background: `${brand.violetDeep}44`,
            border: `1px solid ${brand.violetDeep}66`,
            padding: demoPx(20, phoneWidth),
            animationDelay: animate ? "150ms" : undefined,
          }}
        >
          <p
            className="font-bold leading-snug"
            style={{ fontSize: demoPx(18, phoneWidth), color: brand.text }}
          >
            What&apos;s been draining my energy lately?
          </p>
        </div>

        {/* AI answer — large bubble with reference */}
        <div
          className={`mr-auto max-w-[95%] rounded-3xl rounded-bl-md border ${animate ? "animate-tb-fade-up" : ""}`}
          style={{
            background: brand.cardBg,
            borderColor: brand.cardBorder,
            padding: demoPx(22, phoneWidth),
            boxShadow: `0 0 ${demoPx(30, phoneWidth)}px ${brand.violetDeep}22`,
            animationDelay: animate ? "400ms" : undefined,
          }}
        >
          <p
            className="leading-relaxed"
            style={{
              fontSize: demoPx(17, phoneWidth),
              color: brand.text,
              minHeight: demoPx(52, phoneWidth),
            }}
          >
            {animate ? <ThinkingDots startAt={700} activeFor={500} /> : null}
            <Typewriter
              text={ASK_ANSWER}
              animate={animate}
              startDelay={1200}
              speed={14}
            />
          </p>

          {/* Referenced journal entry — quote block */}
          <div
            className={`mt-5 rounded-2xl border-l-4 ${animate ? "animate-tb-fade-up" : ""}`}
            style={{
              borderColor: brand.violetLight,
              background: `${brand.violetDeep}15`,
              padding: demoPx(16, phoneWidth),
              animationDelay: animate ? "3200ms" : undefined,
            }}
          >
            <p
              className="font-bold uppercase tracking-wider"
              style={{
                fontSize: demoPx(10, phoneWidth),
                color: brand.violetLight,
              }}
            >
              From Tuesday&apos;s entry
            </p>
            <p
              className="mt-2 italic leading-snug"
              style={{
                fontSize: demoPx(14, phoneWidth),
                color: brand.textSecondary,
              }}
            >
              &ldquo;Back-to-back calls all day — I didn&apos;t get to the proposal
              again.&rdquo;
            </p>
          </div>
        </div>
      </div>
    </ContentShell>
  );
}

function ThinkingDots({
  startAt,
  activeFor,
}: {
  startAt: number;
  activeFor: number;
}) {
  return (
    <span
      className="mb-1 inline-flex gap-1 overflow-hidden align-middle"
      style={{
        animation: `tb-thinking-window ${activeFor}ms ${startAt}ms cubic-bezier(0.4,0,1,1) forwards`,
      }}
    >
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="inline-block shrink-0 animate-tb-breathe rounded-full"
          style={{
            width: 6,
            height: 6,
            background: brand.textSecondary,
            animationDelay: `${i * 120}ms`,
            animationDuration: "0.7s",
          }}
        />
      ))}
      <style>{`@keyframes tb-thinking-window { 0% { opacity: 1; width: 26px; margin-right: 4px; } 80% { opacity: 1; width: 26px; margin-right: 4px; } 100% { opacity: 0; width: 0; margin-right: 0; } }`}</style>
    </span>
  );
}

/* ─── Screen 6: Weekly Insights — one report card ─── */

export function MockWeeklyReport({ phoneWidth, animate = true }: MockProps) {
  const metrics = [
    { value: 5, label: "Reflections" },
    { value: 3, label: "Day streak" },
    { symbol: "↑", label: "Energy", color: brand.greenLight },
  ];

  return (
    <ContentShell scene="weekly-report" phoneWidth={phoneWidth} animate={animate} hero>
      <HeroCard phoneWidth={phoneWidth} animate={animate}>
        <p
          className={`text-center font-extrabold uppercase tracking-[0.22em] ${animate ? "animate-tb-fade-up" : ""}`}
          style={{
            fontSize: demoPx(13, phoneWidth),
            color: brand.violetLight,
            animationDelay: animate ? "150ms" : undefined,
          }}
        >
          Your Week
        </p>

        {/* Large bar chart */}
        <div
          className={`mt-5 ${animate ? "animate-tb-fade-up" : ""}`}
          style={{ animationDelay: animate ? "350ms" : undefined }}
        >
          <BarChart
            phoneWidth={phoneWidth}
            values={[2, 3, 1, 4, 2, 3, 5]}
          />
        </div>

        {/* Three large metrics */}
        <div
          className={`mt-6 flex justify-around ${animate ? "animate-tb-fade-up" : ""}`}
          style={{ animationDelay: animate ? "550ms" : undefined }}
        >
          {metrics.map((m, i) => (
            <div key={m.label} className="text-center">
              <p
                className="font-black"
                style={{
                  fontSize: demoPx(36, phoneWidth),
                  color: m.color ?? brand.text,
                }}
              >
                {"symbol" in m && m.symbol ? (
                  m.symbol
                ) : (
                  <CountUp
                    to={m.value as number}
                    animate={animate}
                    startDelay={600 + i * 120}
                    duration={800}
                  />
                )}
              </p>
              <p
                className="mt-1 font-semibold uppercase tracking-wide"
                style={{
                  fontSize: demoPx(11, phoneWidth),
                  color: brand.textSecondary,
                }}
              >
                {m.label}
              </p>
            </div>
          ))}
        </div>

        {/* Executive summary */}
        <div
          className={`mt-6 rounded-2xl border ${animate ? "animate-tb-fade-up" : ""}`}
          style={{
            borderColor: `${brand.indigoLight}33`,
            background: `${brand.indigo}12`,
            padding: demoPx(18, phoneWidth),
            animationDelay: animate ? "900ms" : undefined,
          }}
        >
          <p
            className="font-bold uppercase tracking-wider"
            style={{
              fontSize: demoPx(11, phoneWidth),
              color: brand.indigoLight,
            }}
          >
            Theme
          </p>
          <p
            className="mt-2 font-bold leading-snug"
            style={{ fontSize: demoPx(17, phoneWidth), color: brand.text }}
          >
            Mental load climbed on call-heavy days — but your energy held.
          </p>
        </div>
      </HeroCard>
    </ContentShell>
  );
}

/* ─── Screen 7: Action — large tasks + progress rings ─── */

const ACTION_TASKS = [
  { text: "Block 90 min for Marcus proposal", done: false, priority: "Today" },
  { text: "Reply to investor follow-up", done: true, priority: "Done" },
  { text: "Schedule Q4 hiring conversation", done: false, priority: "This week" },
];

export function MockAction({ phoneWidth, animate = true }: MockProps) {
  const ringSize = demoPx(52, phoneWidth);
  const completed = ACTION_TASKS.filter((t) => t.done).length;
  const progress = completed / ACTION_TASKS.length;

  return (
    <ContentShell scene="action" phoneWidth={phoneWidth} animate={animate} hero>
      <HeroCard phoneWidth={phoneWidth} animate={animate}>
        {/* Progress ring header */}
        <div className="flex items-center gap-4">
          <div className="relative" style={{ width: ringSize, height: ringSize }}>
            <AnimatedRing
              size={ringSize}
              stroke={demoPx(5, phoneWidth)}
              progress={progress}
              color={brand.greenLight}
              animate={animate}
              startDelay={200}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span
                className="font-extrabold"
                style={{ fontSize: demoPx(16, phoneWidth), color: brand.text }}
              >
                {completed}/{ACTION_TASKS.length}
              </span>
            </div>
          </div>
          <div>
            <p
              className="font-extrabold"
              style={{ fontSize: demoPx(20, phoneWidth), color: brand.text }}
            >
              Your Next Moves
            </p>
            <p
              style={{
                fontSize: demoPx(13, phoneWidth),
                color: brand.textSecondary,
              }}
            >
              From today&apos;s insight
            </p>
          </div>
        </div>

        {/* Large task cards */}
        <div className="mt-6 flex flex-col" style={{ gap: demoPx(14, phoneWidth) }}>
          {ACTION_TASKS.map((task, i) => (
            <div
              key={task.text}
              className={`flex items-start gap-4 rounded-2xl border ${animate ? "animate-tb-fade-up" : ""}`}
              style={{
                borderColor: task.done ? `${brand.green}44` : brand.cardBorder,
                background: task.done
                  ? `${brand.green}10`
                  : "rgba(255,255,255,0.04)",
                padding: demoPx(18, phoneWidth),
                animationDelay: animate ? `${400 + i * 160}ms` : undefined,
              }}
            >
              <div
                className="mt-0.5 flex shrink-0 items-center justify-center rounded-full border-2"
                style={{
                  width: demoPx(28, phoneWidth),
                  height: demoPx(28, phoneWidth),
                  borderColor: task.done ? brand.greenLight : brand.textSecondary,
                  background: task.done ? `${brand.green}33` : "transparent",
                }}
              >
                {task.done ? (
                  <svg
                    width={demoPx(14, phoneWidth)}
                    height={demoPx(14, phoneWidth)}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={brand.greenLight}
                    strokeWidth={3}
                  >
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                ) : null}
              </div>
              <div className="min-w-0 flex-1">
                <p
                  className="font-bold leading-snug"
                  style={{
                    fontSize: demoPx(16, phoneWidth),
                    color: task.done ? brand.textSecondary : brand.text,
                    textDecoration: task.done ? "line-through" : "none",
                  }}
                >
                  {task.text}
                </p>
                <p
                  className="mt-1 font-semibold"
                  style={{
                    fontSize: demoPx(12, phoneWidth),
                    color: task.done ? brand.greenLight : brand.amberText,
                  }}
                >
                  {task.priority}
                </p>
              </div>
            </div>
          ))}
        </div>
      </HeroCard>
    </ContentShell>
  );
}

/* ─── Screen 8: Transformation — premium monthly summary ─── */

export function MockTransformation({ phoneWidth, animate = true }: MockProps) {
  const milestones = [
    { label: "Reflections", value: "24" },
    { label: "Patterns found", value: "7" },
    { label: "Loops closed", value: "5" },
  ];

  return (
    <ContentShell scene="transformation" phoneWidth={phoneWidth} animate={animate} hero>
      <HeroCard phoneWidth={phoneWidth} animate={animate}>
        <div className="relative text-center">
          <ConfettiBurst
            animate={animate}
            colors={[brand.violet, brand.violetLight, brand.green, brand.indigoLight]}
            radius={demoPx(80, phoneWidth)}
            startDelay={100}
          />
          <p
            className={`font-bold uppercase tracking-[0.2em] ${animate ? "animate-tb-fade-up" : ""}`}
            style={{
              fontSize: demoPx(12, phoneWidth),
              color: brand.violetLight,
              animationDelay: animate ? "150ms" : undefined,
            }}
          >
            March Summary
          </p>
          <p
            className="font-black leading-none"
            style={{
              fontSize: demoPx(64, phoneWidth),
              color: brand.text,
              marginTop: demoPx(8, phoneWidth),
            }}
          >
            <CountUp
              to={91}
              animate={animate}
              startDelay={300}
              duration={1400}
              formatter={(n) => `${n}%`}
            />
          </p>
          <p
            className={`mt-2 font-semibold ${animate ? "animate-tb-fade-up" : ""}`}
            style={{
              fontSize: demoPx(16, phoneWidth),
              color: brand.greenLight,
              animationDelay: animate ? "900ms" : undefined,
            }}
          >
            Clarity score · All-time high
          </p>
        </div>

        {/* Growth timeline chart */}
        <div
          className={`mt-6 ${animate ? "animate-tb-fade-up" : ""}`}
          style={{ animationDelay: animate ? "1000ms" : undefined }}
        >
          <TrendLine
            phoneWidth={phoneWidth}
            points={[58, 64, 71, 68, 78, 85, 91]}
            color={brand.greenLight}
          />
        </div>

        {/* Achievement cards */}
        <div
          className={`mt-6 flex justify-between gap-2 ${animate ? "animate-tb-fade-up" : ""}`}
          style={{ animationDelay: animate ? "1200ms" : undefined }}
        >
          {milestones.map((m) => (
            <div
              key={m.label}
              className="flex-1 rounded-2xl border text-center"
              style={{
                borderColor: `${brand.violetDeep}44`,
                background: `${brand.violetDeep}12`,
                padding: `${demoPx(14, phoneWidth)}px ${demoPx(8, phoneWidth)}px`,
              }}
            >
              <p
                className="font-black"
                style={{ fontSize: demoPx(28, phoneWidth), color: brand.text }}
              >
                {m.value}
              </p>
              <p
                className="mt-1 font-semibold"
                style={{
                  fontSize: demoPx(10, phoneWidth),
                  color: brand.textSecondary,
                }}
              >
                {m.label}
              </p>
            </div>
          ))}
        </div>

        {/* Inspirational summary */}
        <p
          className={`mt-6 text-center font-bold leading-snug ${animate ? "animate-tb-fade-up" : ""}`}
          style={{
            fontSize: demoPx(17, phoneWidth),
            color: brand.text,
            animationDelay: animate ? "1500ms" : undefined,
          }}
        >
          You&apos;re showing up for yourself — and it&apos;s compounding.
        </p>
      </HeroCard>
    </ContentShell>
  );
}

/* ─── Legacy / gallery-only mocks (unchanged structure) ─── */

export function MockTodayIdle({ phoneWidth, animate = true }: MockProps) {
  const outer = demoPx(200, phoneWidth);
  const ring = demoPx(148, phoneWidth);
  return (
    <ContentShell scene="today-idle" phoneWidth={phoneWidth} animate={animate}>
      <div
        className="relative flex items-center justify-center"
        style={{ width: outer, height: outer }}
      >
        <div
          className={`absolute rounded-full ${animate ? "animate-tb-breathe" : ""}`}
          style={{
            width: demoPx(176, phoneWidth),
            height: demoPx(176, phoneWidth),
            border: `1px solid ${brand.violet}66`,
          }}
        />
        <div
          className={`flex items-center justify-center rounded-full ${animate ? "animate-tb-scale-in" : ""}`}
          style={{
            width: ring,
            height: ring,
            background: brand.violetDeep,
            boxShadow: `0 0 ${demoPx(30, phoneWidth)}px ${brand.violet}99`,
          }}
        >
          <MicIcon size={demoPx(56, phoneWidth)} />
        </div>
      </div>
      <p
        className={`mt-6 text-center leading-relaxed ${animate ? "animate-tb-fade-up" : ""}`}
        style={{
          fontSize: demoPx(14, phoneWidth),
          color: brand.textSecondary,
          animationDelay: animate ? "260ms" : undefined,
        }}
      >
        Share what&apos;s on your mind.
        <br />
        Trailblaiz is listening.
      </p>
    </ContentShell>
  );
}

export function MockInsightReady({ phoneWidth, animate = true }: MockProps) {
  const quote =
    "\u201cYou held it together for everyone today \u2014 but you're allowed to be tired too.\u201d";
  return (
    <ContentShell
      scene="insight-ready"
      phoneWidth={phoneWidth}
      animate={animate}
    >
      <div className="relative flex items-center justify-center">
        <div
          className={`absolute rounded-full ${animate ? "animate-tb-breathe" : ""}`}
          style={{
            width: demoPx(96, phoneWidth),
            height: demoPx(96, phoneWidth),
            background: `${brand.violet}22`,
            filter: "blur(2px)",
          }}
        />
        <div
          className={`flex items-center justify-center rounded-full border ${animate ? "animate-tb-scale-in" : ""}`}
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
              style={
                animate
                  ? {
                      strokeDasharray: 24,
                      strokeDashoffset: 24,
                      animation:
                        "tb-draw-check 0.5s 0.35s cubic-bezier(0.65,0,0.35,1) forwards",
                    }
                  : undefined
              }
            />
          </svg>
        </div>
      </div>
      <p
        className={`mt-4 font-bold uppercase tracking-widest ${animate ? "animate-tb-fade-up" : ""}`}
        style={{
          fontSize: demoPx(13, phoneWidth),
          color: brand.violetLight,
          animationDelay: animate ? "520ms" : undefined,
        }}
      >
        Your insight is ready
      </p>
      <p
        className="mt-4 max-w-full text-center font-semibold leading-snug"
        style={{
          fontSize: demoPx(20, phoneWidth),
          color: brand.text,
          minHeight: demoPx(54, phoneWidth),
        }}
      >
        <Typewriter
          text={quote}
          animate={animate}
          startDelay={780}
          speed={17}
        />
      </p>
      {animate ? (
        <style>{`@keyframes tb-draw-check { to { stroke-dashoffset: 0; } }`}</style>
      ) : null}
    </ContentShell>
  );
}

export function MockInsightsDaily({ phoneWidth, animate = true }: MockProps) {
  return (
    <ContentShell
      scene="insights-daily"
      phoneWidth={phoneWidth}
      animate={animate}
    >
      <p
        className={`max-w-full text-center font-semibold italic leading-snug ${animate ? "animate-tb-fade-up" : ""}`}
        style={{
          fontSize: demoPx(22, phoneWidth),
          color: brand.text,
          animationDelay: animate ? "80ms" : undefined,
        }}
      >
        &ldquo;You held it together for everyone today — but you&apos;re allowed
        to be tired too.&rdquo;
      </p>
    </ContentShell>
  );
}

export function MockNextMove({ phoneWidth, animate = true }: MockProps) {
  const nextMove =
    "Block 90 minutes tomorrow morning for the Marcus proposal — before the inbox takes over.";
  const context =
    "You've circled this four times this month. Today is the day to move on it.";

  return (
    <ContentShell scene="next-move" phoneWidth={phoneWidth} animate={animate} hero>
      <HeroCard phoneWidth={phoneWidth} animate={animate}>
        {/* Context — small, sets up the one move */}
        <p
          className={`leading-snug ${animate ? "animate-tb-fade-up" : ""}`}
          style={{
            fontSize: demoPx(14, phoneWidth),
            color: brand.textSecondary,
            animationDelay: animate ? "120ms" : undefined,
          }}
        >
          {context}
        </p>

        {/* Dominant next move block */}
        <div
          className={`mt-6 rounded-[20px] border ${animate ? "animate-tb-fade-up" : ""}`}
          style={{
            borderColor: `${brand.violetDeep}66`,
            background: `linear-gradient(165deg, ${brand.violetDeep}22 0%, ${brand.indigo}14 100%)`,
            padding: demoPx(24, phoneWidth),
            boxShadow: `0 0 ${demoPx(36, phoneWidth)}px ${brand.violetDeep}33`,
            animationDelay: animate ? "280ms" : undefined,
          }}
        >
          <div className="flex items-center gap-2">
            <svg
              width={demoPx(18, phoneWidth)}
              height={demoPx(18, phoneWidth)}
              viewBox="0 0 24 24"
              fill="none"
              stroke={brand.violetLight}
              strokeWidth={2.5}
            >
              <circle cx="12" cy="12" r="10" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            <p
              className="font-bold uppercase tracking-[0.16em]"
              style={{
                fontSize: demoPx(12, phoneWidth),
                color: brand.violetLight,
              }}
            >
              Your Next Move
            </p>
          </div>

          <p
            className="mt-4 font-bold leading-snug"
            style={{
              fontSize: demoPx(24, phoneWidth),
              color: brand.text,
              minHeight: demoPx(64, phoneWidth),
            }}
          >
            <Typewriter
              text={nextMove}
              animate={animate}
              startDelay={500}
              speed={16}
            />
          </p>
        </div>

        {/* Attention protection — the dream, not a feature list */}
        <p
          className={`mt-6 text-center font-semibold leading-snug ${animate ? "animate-tb-fade-up" : ""}`}
          style={{
            fontSize: demoPx(15, phoneWidth),
            color: brand.text,
            animationDelay: animate ? "2200ms" : undefined,
          }}
        >
          One move — so your attention stays where it matters.
        </p>

        {/* Primary action hint */}
        <div
          className={`mt-5 flex justify-center gap-3 ${animate ? "animate-tb-fade-up" : ""}`}
          style={{ animationDelay: animate ? "2500ms" : undefined }}
        >
          <div
            className="rounded-2xl font-bold"
            style={{
              fontSize: demoPx(14, phoneWidth),
              color: brand.violetLight,
              background: `${brand.violetDeep}33`,
              border: `1px solid ${brand.violetDeep}55`,
              padding: `${demoPx(12, phoneWidth)}px ${demoPx(20, phoneWidth)}px`,
            }}
          >
            Schedule it
          </div>
          <div
            className="rounded-2xl font-semibold"
            style={{
              fontSize: demoPx(14, phoneWidth),
              color: brand.textSecondary,
              border: `1px solid ${brand.cardBorder}`,
              padding: `${demoPx(12, phoneWidth)}px ${demoPx(20, phoneWidth)}px`,
            }}
          >
            Dismiss
          </div>
        </div>
      </HeroCard>
    </ContentShell>
  );
}

export function MockIdentity({ phoneWidth, animate = true }: MockProps) {
  const size = demoPx(180, phoneWidth);
  const stroke = demoPx(10, phoneWidth);
  return (
    <ContentShell scene="identity" phoneWidth={phoneWidth} animate={animate}>
      <p
        className={`font-bold italic ${animate ? "animate-tb-fade-up" : ""}`}
        style={{
          fontSize: demoPx(18, phoneWidth),
          color: brand.text,
          animationDelay: animate ? "80ms" : undefined,
        }}
      >
        &ldquo;The Present Father&rdquo;
      </p>
      <div className="relative mt-4" style={{ width: size, height: size }}>
        <AnimatedRing
          size={size}
          stroke={stroke}
          progress={0.83}
          color={brand.violetLight}
          animate={animate}
          startDelay={380}
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className="font-extrabold"
            style={{ fontSize: demoPx(34, phoneWidth), color: brand.text }}
          >
            <CountUp
              to={83}
              animate={animate}
              startDelay={380}
              duration={1400}
              formatter={(n) => `${n}%`}
            />
          </span>
          <span
            style={{
              fontSize: demoPx(12, phoneWidth),
              color: brand.textSecondary,
            }}
          >
            aligned this week
          </span>
        </div>
      </div>
    </ContentShell>
  );
}

export function MockTrailMap({ phoneWidth, animate = true }: MockProps) {
  return (
    <ContentShell scene="trail-map" phoneWidth={phoneWidth} animate={animate}>
      <Card phoneWidth={phoneWidth} animate={animate}>
        <p
          className="text-center font-extrabold uppercase tracking-[0.2em]"
          style={{ fontSize: demoPx(12, phoneWidth), color: brand.violetLight }}
        >
          Your Week
        </p>
        <p
          className="mt-4 leading-relaxed"
          style={{ fontSize: demoPx(15, phoneWidth), color: brand.textSecondary }}
        >
          Legacy trail map mock — see weekly-report for App Store frame.
        </p>
      </Card>
    </ContentShell>
  );
}

const MILESTONE_CONFETTI_COLORS = [
  brand.violet,
  brand.violetLight,
  brand.green,
  brand.indigoLight,
];

export function MockMilestone({ phoneWidth, animate = true }: MockProps) {
  const size = demoPx(120, phoneWidth);
  return (
    <ContentShell scene="milestone" phoneWidth={phoneWidth} animate={animate}>
      <div
        className="relative flex items-center justify-center"
        style={{ width: size * 1.6, height: size * 1.6 }}
      >
        <ConfettiBurst
          animate={animate}
          colors={MILESTONE_CONFETTI_COLORS}
          radius={size * 0.62}
          startDelay={140}
        />
        <div
          className={`flex items-center justify-center rounded-full border ${animate ? "animate-tb-scale-in" : ""}`}
          style={{
            width: size,
            height: size,
            background: `linear-gradient(155deg, ${brand.violetDeep} 0%, ${brand.indigo} 100%)`,
            borderColor: `${brand.violetLight}55`,
            boxShadow: `0 0 ${demoPx(28, phoneWidth)}px ${brand.violet}66`,
          }}
        >
          <span
            className="font-extrabold"
            style={{ fontSize: demoPx(34, phoneWidth), color: brand.text }}
          >
            10
          </span>
        </div>
      </div>
      <p
        className="mt-6 font-bold uppercase tracking-widest"
        style={{ fontSize: demoPx(13, phoneWidth), color: brand.violetLight }}
      >
        10 reflections
      </p>
    </ContentShell>
  );
}

const BREATH_PHASES = [
  { label: "Breathe in", cls: "animate-tb-phase-1" },
  { label: "Hold", cls: "animate-tb-phase-2" },
  { label: "Breathe out", cls: "animate-tb-phase-3" },
  { label: "Hold", cls: "animate-tb-phase-4" },
];

export function MockBreathwork({ phoneWidth, animate = true }: MockProps) {
  const size = demoPx(156, phoneWidth);
  return (
    <ContentShell scene="breathwork" phoneWidth={phoneWidth} animate={animate}>
      <div
        className="relative flex items-center justify-center"
        style={{ width: size * 1.5, height: size * 1.5 }}
      >
        <div
          className={`absolute rounded-[28%] ${animate ? "animate-tb-box-breathe" : ""}`}
          style={{
            width: size,
            height: size,
            background: `linear-gradient(155deg, ${brand.violetDeep}55 0%, ${brand.indigo}44 100%)`,
            border: `1.5px solid ${brand.violetLight}55`,
          }}
        />
      </div>
      <div className="relative mt-7 flex h-[1.4em] items-center justify-center">
        {animate ? (
          BREATH_PHASES.map((phase, i) => (
            <span
              key={phase.label + i}
              className={`absolute font-bold uppercase tracking-widest ${phase.cls}`}
              style={{
                fontSize: demoPx(15, phoneWidth),
                color: brand.violetLight,
              }}
            >
              {phase.label}
            </span>
          ))
        ) : (
          <span
            className="font-bold uppercase tracking-widest"
            style={{
              fontSize: demoPx(15, phoneWidth),
              color: brand.violetLight,
            }}
          >
            Breathe in
          </span>
        )}
      </div>
    </ContentShell>
  );
}

const MOCK_MAP: Record<MockScreenId, (props: MockProps) => ReactNode> = {
  "today-idle": MockTodayIdle,
  recording: MockRecording,
  "insight-ready": MockInsightReady,
  "insights-daily": MockInsightsDaily,
  "next-move": MockNextMove,
  pattern: MockPattern,
  ask: MockAsk,
  "open-loops": MockOpenLoops,
  identity: MockIdentity,
  "trail-map": MockTrailMap,
  growth: MockGrowth,
  "whats-changing": MockWhatsChanging,
  "weekly-report": MockWeeklyReport,
  action: MockAction,
  transformation: MockTransformation,
  milestone: MockMilestone,
  breathwork: MockBreathwork,
};

export function MockScreen({
  id,
  phoneWidth = 820,
  animate = true,
}: {
  id: MockScreenId;
  phoneWidth?: number;
  animate?: boolean;
}) {
  const Component = MOCK_MAP[id];
  return <Component phoneWidth={phoneWidth} animate={animate} />;
}

export const ALL_MOCK_SCREEN_IDS = Object.keys(MOCK_MAP) as MockScreenId[];
