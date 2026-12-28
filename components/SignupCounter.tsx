"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

const STORAGE_KEY = "trailblaiz_local_join_count";

type Props = {
  baseCount?: number;
  bumpOnJoin?: number;
};

export function SignupCounter({ baseCount = 428, bumpOnJoin = 1 }: Props) {
  const [localBump, setLocalBump] = useState(0);
  const [animCount, setAnimCount] = useState(baseCount);

  useEffect(() => {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? Number.parseInt(raw, 10) : 0;
    const n = Number.isFinite(parsed) ? clamp(parsed, 0, 999_999) : 0;
    setLocalBump(n);

    const onJoined = () => {
      const current = window.localStorage.getItem(STORAGE_KEY);
      const parsedCurrent = current ? Number.parseInt(current, 10) : 0;
      const base = Number.isFinite(parsedCurrent) ? parsedCurrent : 0;
      const next = clamp(base + bumpOnJoin, 0, 999_999);
      window.localStorage.setItem(STORAGE_KEY, String(next));
      setLocalBump(next);
    };

    window.addEventListener("trailblaiz:joined", onJoined);
    return () => window.removeEventListener("trailblaiz:joined", onJoined);
  }, [bumpOnJoin]);

  const onJoinedClick = useCallback(() => {
    const next = clamp(localBump + bumpOnJoin, 0, 999_999);
    setLocalBump(next);
    window.localStorage.setItem(STORAGE_KEY, String(next));
  }, [localBump, bumpOnJoin]);

  const target = baseCount + localBump;
  const formattedCount = useMemo(
    () =>
      new Intl.NumberFormat(undefined, {
        notation: "compact",
        maximumFractionDigits: 1,
      }).format(animCount),
    [animCount],
  );

  useEffect(() => {
    let frame = 0;
    const start = performance.now();
    const from = animCount;
    const tick = (now: number) => {
      const t = clamp((now - start) / 550, 0, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setAnimCount(Math.round(from + (target - from) * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
    // Intentionally depend only on `target`; `from` is the count at the start of this transition.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);

  return (
    <div className="flex flex-col gap-3 rounded-tb-card border border-border bg-surface-raised p-5 shadow-tb-inset backdrop-blur sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-sm font-medium text-muted">Early access waitlist</p>
        <p className="mt-1 text-2xl font-semibold tracking-tight text-primary">
          {formattedCount}{" "}
          <span className="text-muted">joined</span>
        </p>
      </div>
      <button
        type="button"
        onClick={onJoinedClick}
        className="tb-btn h-11 rounded-tb-button border border-border bg-surface-overlay px-4 text-sm font-semibold text-primary hover:bg-white/10"
      >
        I just joined
      </button>
    </div>
  );
}
