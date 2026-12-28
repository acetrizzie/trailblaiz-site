export const IPHONE_67 = { width: 1284, height: 2778 } as const;

export type ScreenshotLayout =
  | "phone-center"
  | "phone-tilt"
  | "phone-float"
  | "phone-hero";

export type MockScreenId =
  | "today-idle"
  | "recording"
  | "insight-ready"
  | "insights-daily"
  | "next-move"
  | "pattern"
  | "ask"
  | "open-loops"
  | "identity"
  | "trail-map"
  | "growth"
  | "whats-changing"
  | "weekly-report"
  | "action"
  | "transformation"
  | "milestone"
  | "breathwork";

export type BrandBackground = "ink" | "violet" | "indigo";

export type Floater = {
  text: string;
  top: string;
  side: "left" | "right";
  offset?: number;
  variant?: "pill" | "badge" | "glass";
};

export type ScreenshotConfig = {
  id: number;
  headline: string;
  subheadline?: string;
  mockScreen: MockScreenId;
  layout: ScreenshotLayout;
  background: BrandBackground;
  floaters?: Floater[];
};

/** 8 marketing frames — one unmistakable product moment each */
export const APP_STORE_SCREENSHOTS: ScreenshotConfig[] = [
  {
    id: 1,
    headline: "Just\ntalk.",
    subheadline: "Capture what's spinning. Zero homework.",
    mockScreen: "recording",
    layout: "phone-hero",
    background: "violet",
    floaters: [
      { text: "Voice Capture", top: "50%", side: "right", variant: "badge" },
    ],
  },
  {
    id: 2,
    headline: "Discover\npatterns.",
    subheadline: "AI surfaces what you can't see on your own.",
    mockScreen: "pattern",
    layout: "phone-float",
    background: "indigo",
    floaters: [
      { text: "Pattern Detected", top: "51%", side: "left", variant: "glass" },
    ],
  },
  {
    id: 3,
    headline: "See your\ngrowth.",
    subheadline: "Progress, momentum, and alignment — over time.",
    mockScreen: "growth",
    layout: "phone-center",
    background: "ink",
    floaters: [
      { text: "Growth Score", top: "52%", side: "right", variant: "pill" },
    ],
  },
  {
    id: 4,
    headline: "Know what\ndeserves attention.",
    subheadline: "Unresolved thoughts, prioritized for you.",
    mockScreen: "open-loops",
    layout: "phone-tilt",
    background: "violet",
    floaters: [
      { text: "Open Loops", top: "50%", side: "left", variant: "glass" },
    ],
  },
  {
    id: 5,
    headline: "It remembers\neverything.",
    subheadline: "Ask your journal anything — built from your reflections.",
    mockScreen: "ask",
    layout: "phone-center",
    background: "indigo",
    floaters: [
      { text: "Ask Your Journal", top: "53%", side: "right", variant: "badge" },
    ],
  },
  {
    id: 6,
    headline: "Understand\nyour week.",
    subheadline: "One beautiful report. Three clear metrics.",
    mockScreen: "weekly-report",
    layout: "phone-float",
    background: "ink",
    floaters: [
      { text: "Weekly Wrapped", top: "49%", side: "left", variant: "badge" },
    ],
  },
  {
    id: 7,
    headline: "Stop spinning.\nStart moving.",
    subheadline: "One clear next move — protect your attention for what matters.",
    mockScreen: "next-move",
    layout: "phone-hero",
    background: "violet",
    floaters: [
      { text: "Your Next Move", top: "50%", side: "right", variant: "badge" },
    ],
  },
  {
    id: 8,
    headline: "Ask your journal\nanything.",
    subheadline: "Built from everything you've captured — not generic AI.",
    mockScreen: "ask",
    layout: "phone-hero",
    background: "indigo",
    floaters: [
      { text: "Ask Your Journal", top: "52%", side: "left", variant: "badge" },
    ],
  },
];
