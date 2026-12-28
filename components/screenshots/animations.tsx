"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Reveals `text` one character at a time — the "text populating" effect used
 * on Pattern Detected / Ask Your Journal / Insight Ready. When `animate` is
 * false (static export renders) the full string shows immediately.
 */
export function Typewriter({
  text,
  animate,
  startDelay = 0,
  speed = 16,
  showCursor = true,
  className,
  style,
}: {
  text: string;
  animate: boolean;
  startDelay?: number;
  speed?: number;
  showCursor?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  const [count, setCount] = useState(animate ? 0 : text.length);
  const [done, setDone] = useState(!animate);

  useEffect(() => {
    if (!animate) {
      setCount(text.length);
      setDone(true);
      return;
    }
    setCount(0);
    setDone(false);
    let i = 0;
    let interval: ReturnType<typeof setInterval> | null = null;
    const startTimer = setTimeout(() => {
      interval = setInterval(() => {
        i += 1;
        setCount(i);
        if (i >= text.length) {
          if (interval) clearInterval(interval);
          setDone(true);
        }
      }, speed);
    }, startDelay);
    return () => {
      clearTimeout(startTimer);
      if (interval) clearInterval(interval);
    };
  }, [text, animate, startDelay, speed]);

  return (
    <span className={className} style={style}>
      {text.slice(0, count)}
      {showCursor && !done ? (
        <span
          className="ml-[2px] inline-block animate-tb-blink"
          style={{
            width: "2px",
            height: "1em",
            background: "currentColor",
            verticalAlign: "-0.1em",
          }}
        />
      ) : null}
    </span>
  );
}

/** Counts up from 0 to `to` — used for the Identity ring % and Trail Map stats. */
export function CountUp({
  to,
  animate,
  startDelay = 0,
  duration = 900,
  formatter,
}: {
  to: number;
  animate: boolean;
  startDelay?: number;
  duration?: number;
  formatter?: (n: number) => string;
}) {
  const [value, setValue] = useState(animate ? 0 : to);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!animate) {
      setValue(to);
      return;
    }
    setValue(0);
    const startTimer = setTimeout(() => {
      const start = performance.now();
      const tick = (now: number) => {
        const elapsed = now - start;
        const progress = Math.min(1, elapsed / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        setValue(Math.round(eased * to));
        if (progress < 1) {
          rafRef.current = requestAnimationFrame(tick);
        }
      };
      rafRef.current = requestAnimationFrame(tick);
    }, startDelay);
    return () => {
      clearTimeout(startTimer);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [to, animate, startDelay, duration]);

  return <>{formatter ? formatter(value) : value}</>;
}

/** Progress ring whose stroke draws itself in on mount instead of appearing pre-filled. */
export function AnimatedRing({
  size,
  stroke,
  progress,
  color,
  trackColor = "rgba(255,255,255,0.08)",
  animate,
  startDelay = 0,
}: {
  size: number;
  stroke: number;
  progress: number;
  color: string;
  trackColor?: string;
  animate: boolean;
  startDelay?: number;
}) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const target = circ * (1 - progress);

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{ transform: "rotate(-90deg)" }}
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={trackColor}
        strokeWidth={stroke}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={circ}
        strokeDashoffset={animate ? circ : target}
        className={animate ? "animate-tb-ring-reveal" : undefined}
        style={
          animate
            ? ({
                "--tb-circ": `${circ}px`,
                animationDelay: `${startDelay}ms`,
              } as React.CSSProperties)
            : { strokeDashoffset: target }
        }
      />
    </svg>
  );
}

/** Small radiating dots — the "confetti burst" behind a milestone badge. */
export function ConfettiBurst({
  animate,
  colors,
  count = 10,
  radius = 60,
  startDelay = 0,
}: {
  animate: boolean;
  colors: string[];
  count?: number;
  radius?: number;
  startDelay?: number;
}) {
  if (!animate) return null;
  const dots = Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2;
    const dist = radius * (0.7 + (i % 3) * 0.15);
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist;
    const color = colors[i % colors.length];
    const size = 5 + (i % 3) * 2;
    return (
      <span
        key={i}
        className="absolute left-1/2 top-1/2 animate-tb-confetti rounded-full"
        style={
          {
            width: size,
            height: size,
            background: color,
            marginLeft: -size / 2,
            marginTop: -size / 2,
            animationDelay: `${startDelay + 40}ms`,
            "--tb-dx": `${dx}px`,
            "--tb-dy": `${dy}px`,
          } as React.CSSProperties
        }
      />
    );
  });
  return <div className="pointer-events-none absolute inset-0">{dots}</div>;
}
