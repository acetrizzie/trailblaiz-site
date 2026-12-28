import { memo } from "react";

const STATS = [
  { value: "12", label: "Thoughts walked" },
  { value: "4h 18m", label: "Thinking time" },
  { value: "18,420", label: "Steps" },
] as const;

function WalkStatsCardComponent() {
  return (
    <div className="rounded-tb-card border border-border bg-surface p-6 shadow-tb-inset sm:p-8">
      <p className="type-caption text-muted">Thinking, not fitness</p>
      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
        {STATS.map((stat) => (
          <div key={stat.label}>
            <p className="text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
              {stat.value}
            </p>
            <p className="mt-1 text-sm text-muted">{stat.label}</p>
          </div>
        ))}
      </div>
      <p className="mt-8 text-pretty text-base italic leading-relaxed text-secondary">
        You gave your brain some room. The steps came with it.
      </p>
    </div>
  );
}

export const WalkStatsCard = memo(WalkStatsCardComponent);
