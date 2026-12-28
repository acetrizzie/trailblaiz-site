type State = "closed" | "open" | "half";

/** Simple circuit breaker for flaky third-party deps (e.g. Kit). */
export function createCircuitBreaker(opts: {
  failureThreshold?: number;
  coolDownMs?: number;
}) {
  const failureThreshold = opts.failureThreshold ?? 5;
  const coolDownMs = opts.coolDownMs ?? 30_000;
  let failures = 0;
  let state: State = "closed";
  let openedAt = 0;

  return {
    allow(): boolean {
      if (state === "closed") return true;
      if (state === "open" && Date.now() - openedAt >= coolDownMs) {
        state = "half";
        return true;
      }
      return state === "half";
    },
    success() {
      failures = 0;
      state = "closed";
    },
    failure() {
      failures += 1;
      if (failures >= failureThreshold) {
        state = "open";
        openedAt = Date.now();
      }
    },
  };
}
