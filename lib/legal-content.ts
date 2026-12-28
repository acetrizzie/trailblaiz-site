/** Accessibility statement copy. Privacy and terms live at api.trailblaiz.me. */

import { siteConfig } from "@/lib/site";

export const accessibilitySections = [
  {
    title: "Our commitment",
    body: `Trailblaiz is built for people who think differently — including users who rely on assistive technology. We aim to meet Web Content Accessibility Guidelines (WCAG) 2.1 Level AA across our marketing website and mobile app. Accessibility is ongoing work, not a one-time checklist. Last updated August 9, 2026.`,
  },
  {
    title: "Website (trailblaiz.me)",
    body: `Our marketing site includes: a skip-to-main-content link; semantic page structure and labeled navigation; visible keyboard focus indicators; support for prefers-reduced-motion; form labels and error associations on the waitlist signup; alt text on meaningful images; and a cookie consent dialog that can be dismissed with the keyboard. We review contrast and focus states as part of site updates.`,
  },
  {
    title: "Mobile app (iOS)",
    body: `Trailblaiz is voice-first — you can capture journal entries by speaking, not only by typing. The app uses a color system audited for WCAG AA text contrast in light and dark themes. Primary controls meet minimum touch-target sizes. Key flows (journal capture, tab navigation, and shared buttons) include VoiceOver labels. We continue expanding screen-reader coverage across all screens.`,
  },
  {
    title: "Known limitations",
    body: `We are still improving full VoiceOver coverage on every screen, dynamic type scaling in all layouts, and automated accessibility testing in our release process. Embedded third-party content (for example, video players or App Store badges) may not fully match our standards. If something blocks you from using Trailblaiz, please tell us — that feedback directly prioritizes our roadmap.`,
  },
  {
    title: "Report a barrier or request accommodation",
    body: `Email info@trailblaiz.me with the subject line "Accessibility" and include: what you were trying to do, which product (website or app), your device and assistive technology (if any), and what went wrong. We aim to respond within five business days and will work with you on a reasonable accommodation or fix.`,
  },
  {
    title: "Related policies",
    body: `Privacy Policy: ${siteConfig.privacyUrl} · Terms of Service: ${siteConfig.termsUrl} · Support: https://trailblaiz.me/support`,
  },
] as const;
