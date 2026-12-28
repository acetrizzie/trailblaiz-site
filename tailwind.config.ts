import type { Config } from "tailwindcss";

/**
 * Tailwind theme maps to CSS design tokens in app/globals.css.
 * Prefer semantic utilities (bg-surface, text-muted, border-border, etc.).
 */
const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "var(--color-ink-950)",
        },
        background: "var(--color-background)",
        foreground: "var(--color-foreground)",
        primary: "var(--color-text-primary)",
        secondary: "var(--color-text-secondary)",
        muted: "var(--color-text-muted)",
        faint: "var(--color-text-faint)",
        disabled: "var(--color-text-disabled)",
        border: {
          DEFAULT: "var(--color-border)",
          subtle: "var(--color-border-subtle)",
          strong: "var(--color-border-strong)",
        },
        surface: {
          DEFAULT: "var(--color-surface)",
          raised: "var(--color-surface-raised)",
          overlay: "var(--color-surface-overlay)",
          input: "var(--color-surface-input)",
        },
        accent: {
          DEFAULT: "var(--color-accent)",
          strong: "var(--color-accent-strong)",
          soft: "var(--color-accent-soft)",
        },
        success: "var(--color-success)",
        warning: "var(--color-warning)",
        danger: "var(--color-danger)",
        link: "var(--color-link)",
      },
      borderRadius: {
        "tb-sm": "var(--radius-sm)",
        "tb-md": "var(--radius-md)",
        "tb-lg": "var(--radius-lg)",
        "tb-xl": "var(--radius-xl)",
        "tb-2xl": "var(--radius-2xl)",
        "tb-pill": "var(--radius-pill)",
        "tb-button": "var(--radius-button)",
        "tb-card": "var(--radius-card)",
        "tb-input": "var(--radius-input)",
      },
      spacing: {
        "tb-header": "var(--header-height)",
      },
      maxWidth: {
        content: "var(--content-max)",
        prose: "var(--prose-max)",
      },
      boxShadow: {
        "tb-inset": "var(--shadow-inset-hairline)",
        "tb-inset-soft": "var(--shadow-inset-soft)",
        "tb-card": "var(--shadow-card)",
        "tb-focus-accent": "var(--shadow-focus-accent)",
        "tb-elevated": "var(--shadow-elevated)",
      },
      zIndex: {
        sticky: "var(--z-sticky)",
        overlay: "var(--z-overlay)",
        modal: "var(--z-modal)",
        toast: "var(--z-toast)",
      },
      keyframes: {
        "tb-fade-up": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "tb-fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "tb-pop-in": {
          "0%": { opacity: "0", transform: "scale(0.55)" },
          "65%": { opacity: "1", transform: "scale(1.08)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        "tb-scale-in": {
          "0%": { opacity: "0", transform: "scale(0.4)" },
          "55%": { opacity: "1", transform: "scale(1.14)" },
          "78%": { transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        "tb-breathe": {
          "0%, 100%": { transform: "scale(1)", opacity: "0.55" },
          "50%": { transform: "scale(1.08)", opacity: "0.95" },
        },
        "tb-blink": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.15" },
        },
        "tb-wave": {
          "0%, 100%": { transform: "scaleY(0.55)" },
          "50%": { transform: "scaleY(1)" },
        },
        "tb-draw-x": {
          "0%": { transform: "scaleX(0)" },
          "100%": { transform: "scaleX(1)" },
        },
        "tb-ring-reveal": {
          "0%": { strokeDashoffset: "var(--tb-circ)" },
          "100%": { strokeDashoffset: "0" },
        },
        "tb-confetti": {
          "0%": { opacity: "1", transform: "translate(0, 0) scale(1)" },
          "100%": {
            opacity: "0",
            transform: "translate(var(--tb-dx), var(--tb-dy)) scale(0.3)",
          },
        },
        "tb-box-breathe": {
          "0%": { transform: "scale(0.82)" },
          "25%": { transform: "scale(1.16)" },
          "50%": { transform: "scale(1.16)" },
          "75%": { transform: "scale(0.82)" },
          "100%": { transform: "scale(0.82)" },
        },
        "tb-phase-1": {
          "0%, 25%": { opacity: "1" },
          "26%, 99%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "tb-phase-2": {
          "0%, 24%": { opacity: "0" },
          "25%, 50%": { opacity: "1" },
          "51%, 100%": { opacity: "0" },
        },
        "tb-phase-3": {
          "0%, 49%": { opacity: "0" },
          "50%, 75%": { opacity: "1" },
          "76%, 100%": { opacity: "0" },
        },
        "tb-phase-4": {
          "0%, 74%": { opacity: "0" },
          "75%, 100%": { opacity: "1" },
        },
        "tb-flash": {
          "0%": { opacity: "0" },
          "18%": { opacity: "0.9" },
          "100%": { opacity: "0" },
        },
        "tb-float-up": {
          "0%": { opacity: "0", transform: "translateY(28px) scale(0.94)" },
          "70%": { opacity: "1", transform: "translateY(-4px) scale(1.02)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
      },
      animation: {
        "tb-fade-up": "tb-fade-up 0.6s cubic-bezier(0.16,1,0.3,1) both",
        "tb-fade-in": "tb-fade-in 0.6s ease-out both",
        "tb-pop-in": "tb-pop-in 0.55s cubic-bezier(0.34,1.56,0.64,1) both",
        "tb-scale-in": "tb-scale-in 0.8s cubic-bezier(0.34,1.56,0.64,1) both",
        "tb-breathe": "tb-breathe 3.2s ease-in-out infinite",
        "tb-blink": "tb-blink 1.1s ease-in-out infinite",
        "tb-wave": "tb-wave 1s ease-in-out infinite",
        "tb-draw-x": "tb-draw-x 0.7s cubic-bezier(0.16,1,0.3,1) both",
        "tb-ring-reveal": "tb-ring-reveal 1.4s cubic-bezier(0.16,1,0.3,1) both",
        "tb-confetti": "tb-confetti 0.9s ease-out both",
        "tb-box-breathe": "tb-box-breathe 16s ease-in-out infinite",
        "tb-phase-1": "tb-phase-1 16s linear infinite",
        "tb-phase-2": "tb-phase-2 16s linear infinite",
        "tb-phase-3": "tb-phase-3 16s linear infinite",
        "tb-phase-4": "tb-phase-4 16s linear infinite",
        "tb-flash": "tb-flash 0.7s ease-out both",
        "tb-float-up": "tb-float-up 0.65s cubic-bezier(0.16,1,0.3,1) both",
      },
    },
  },
  plugins: [],
};

export default config;
