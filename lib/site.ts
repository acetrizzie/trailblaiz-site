/** Public site URL: set in `.env.local` for builds (defaults to production domain). */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://trailblaiz.me"
).replace(/\/$/, "");

const DEFAULT_APP_STORE_URL =
  "https://apps.apple.com/app/trailblaiz/id6761481117";

/** Set NEXT_PUBLIC_APP_STORE_URL to override the live App Store listing. */
export const appStoreUrl = (
  process.env.NEXT_PUBLIC_APP_STORE_URL ?? DEFAULT_APP_STORE_URL
).trim();

export const siteConfig = {
  name: "Trailblaiz",
  tagline: "the smart journal for ambitious dads",
  title: "Trailblaiz | The smart journal for ambitious dads",
  appStoreUrl: appStoreUrl || DEFAULT_APP_STORE_URL,
  reviewUrl: "https://apps.apple.com/app/id6761481117?action=write-review",
  /** Live app policy: trailblaiz.me /privacy and /terms 301 here. */
  privacyUrl: "https://api.trailblaiz.me/privacy",
  termsUrl: "https://api.trailblaiz.me/terms",
  description:
    "A smart journal for ambitious dads carrying too much. Dump what's on your mind, see your patterns, get your next move. Community coming. 7-day free trial.",
  appDescription:
    "A smart journal for ambitious dads carrying too much. Dump what's on your mind, see your patterns, get your next move. Community coming. 7-day free trial.",
  url: siteUrl,
  ogImage: process.env.NEXT_PUBLIC_OG_IMAGE ?? "/og-trailblaiz.png",
  ogImageAlt: "Trailblaiz, the smart journal for ambitious dads",
  locale: "en_US",
  author: {
    name: "Acie Tran",
    url: "https://www.linkedin.com/in/acietran/",
  },
  social: {
    instagram: "https://www.instagram.com/trailblaiz.me/",
    linkedin: "https://www.linkedin.com/in/acietran/",
    founder: {
      instagram: "https://www.instagram.com/acietran/",
      youtube: "https://www.youtube.com/@acetrizzie",
      linkedin: "https://www.linkedin.com/in/acietran/",
    },
    brand: {
      instagram: "https://www.instagram.com/trailblaiz.me/",
      tiktok: "https://www.tiktok.com/@trailblaizin",
    },
  },
  keywords: [
    "voice journal",
    "voice journal app",
    "smart journal",
    "AI journal",
    "AI voice journal",
    "journal for dads",
    "journal for ambitious dads",
  ],
} as const;
