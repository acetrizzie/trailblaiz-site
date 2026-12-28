/** Trailblaiz brand tokens — mirrors CSS vars in app/globals.css (screenshot canvases need concrete hex). */
export const brand = {
  ink: "#07060a", // --color-ink-950
  demoBg: ["#08080F", "#0D0D1C"] as const,
  violet: "#A855F7", // --color-violet-500 / --color-accent
  violetDeep: "#7C3AED", // --color-violet-600 / --color-accent-strong
  violetLight: "#C4B5FD",
  indigo: "#4F46E5",
  indigoLight: "#818CF8",
  text: "#F8FAFC",
  textSecondary: "#94A3B8",
  green: "#10B981", // --color-success
  greenLight: "#6EE7B7",
  /** Muted fill/border only — never use for text on the demo bg, it fails contrast. Use amberText. */
  amber: "#F59E0B",
  /** Warmer, lighter gold — passes contrast for small text on demoBg where `amber` looked muddy. */
  amberText: "#FBBF77",
  red: "#EF4444", // --color-danger
  cardBg: "rgba(255,255,255,0.04)", // --color-surface-raised
  cardBorder: "rgba(255,255,255,0.08)",
} as const;

/** iPhone 15 Pro logical width in points — demo sizes are authored at this scale */
export const PHONE_LOGICAL_WIDTH = 393;

/**
 * Scale demo-scene pixel values to the mock phone width.
 * DemoSceneScreen uses ~393pt-wide layout values.
 */
export function demoPx(n: number, phoneWidth = 820) {
  return Math.round(n * (phoneWidth / PHONE_LOGICAL_WIDTH));
}

/** Default mock phone width on 1284px App Store canvas */
export const PHONE_DISPLAY_WIDTH = 820;
