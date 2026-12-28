"use client";

import posthog from "posthog-js";

import { hasAnalyticsConsent } from "@/lib/analytics-consent";
import { siteConfig } from "@/lib/site";

export type SocialFollowPlacement = "blog_article" | "author_page" | "site_footer";
type SocialAccount = "founder" | "trailblaiz";
type SocialPlatform = "instagram" | "youtube" | "linkedin" | "tiktok";

type SocialLink = {
  account: SocialAccount;
  platform: SocialPlatform;
  label: string;
  href: string;
  ariaLabel: string;
};

const founderLinks: readonly SocialLink[] = [
  {
    account: "founder",
    platform: "instagram",
    label: "Instagram @acietran",
    href: siteConfig.social.founder.instagram,
    ariaLabel: "Acie Tran on Instagram, @acietran (opens in a new tab)",
  },
  {
    account: "founder",
    platform: "youtube",
    label: "YouTube @acetrizzie",
    href: siteConfig.social.founder.youtube,
    ariaLabel: "Acie Tran on YouTube, @acetrizzie (opens in a new tab)",
  },
  {
    account: "founder",
    platform: "linkedin",
    label: "LinkedIn",
    href: siteConfig.social.founder.linkedin,
    ariaLabel: "Acie Tran on LinkedIn (opens in a new tab)",
  },
];

const brandLinks: readonly SocialLink[] = [
  {
    account: "trailblaiz",
    platform: "instagram",
    label: "Instagram @trailblaiz.me",
    href: siteConfig.social.brand.instagram,
    ariaLabel: "Trailblaiz on Instagram, @trailblaiz.me (opens in a new tab)",
  },
  {
    account: "trailblaiz",
    platform: "tiktok",
    label: "TikTok @trailblaizin",
    href: siteConfig.social.brand.tiktok,
    ariaLabel: "Trailblaiz on TikTok, @trailblaizin (opens in a new tab)",
  },
];

function canCapture(): boolean {
  if (typeof window === "undefined") return false;
  if (process.env.NODE_ENV !== "production") return false;
  if (!process.env.NEXT_PUBLIC_POSTHOG_KEY) return false;
  return hasAnalyticsConsent();
}

function trackSocialFollowClick(
  link: SocialLink,
  placement: SocialFollowPlacement,
  articleSlug?: string,
) {
  if (!canCapture()) return;
  posthog.capture("social_follow_click", {
    account: link.account,
    platform: link.platform,
    placement,
    ...(articleSlug ? { article_slug: articleSlug } : {}),
  });
}

function SocialIcon({ platform, className }: { platform: SocialPlatform; className?: string }) {
  const common = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    focusable: false,
  };
  switch (platform) {
    case "instagram":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
        </svg>
      );
    case "youtube":
      return (
        <svg {...common}>
          <rect x="2.5" y="5.5" width="19" height="13" rx="3.5" />
          <path d="M10.2 9.2v5.6l4.8-2.8z" fill="currentColor" stroke="none" />
        </svg>
      );
    case "linkedin":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M8 10.5V17" />
          <circle cx="8" cy="7.4" r="0.9" fill="currentColor" stroke="none" />
          <path d="M12 17v-6.5" />
          <path d="M12 13.6c0-1.8 1.1-3.1 2.6-3.1 1.5 0 2.4 1.1 2.4 3V17" />
        </svg>
      );
    case "tiktok":
      return (
        <svg {...common}>
          <path d="M14.2 3.5v11.1a3.9 3.9 0 1 1-3.9-3.9" />
          <path d="M14.2 3.5c.4 2.7 2.2 4.5 4.8 4.8" />
        </svg>
      );
  }
}

function PillLink({
  link,
  placement,
  articleSlug,
}: {
  link: SocialLink;
  placement: SocialFollowPlacement;
  articleSlug?: string;
}) {
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={link.ariaLabel}
      onClick={() => trackSocialFollowClick(link, placement, articleSlug)}
      className="inline-flex items-center gap-2 rounded-tb-pill border border-border bg-surface-raised px-3.5 py-2 text-sm font-medium text-secondary outline-none transition hover:border-accent hover:text-accent focus-visible:ring-2 focus-visible:ring-white/40"
    >
      <SocialIcon platform={link.platform} className="h-4 w-4 shrink-0" />
      <span>{link.label}</span>
    </a>
  );
}

function FooterLink({
  link,
  placement,
}: {
  link: SocialLink;
  placement: SocialFollowPlacement;
}) {
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={link.ariaLabel}
      onClick={() => trackSocialFollowClick(link, placement)}
      className="inline-flex items-center gap-1.5 rounded-tb-sm text-sm text-secondary outline-none transition hover:text-accent focus-visible:ring-2 focus-visible:ring-white/40"
    >
      <SocialIcon platform={link.platform} className="h-4 w-4 shrink-0" />
      <span>{link.label}</span>
    </a>
  );
}

export function SocialFollowCta({
  variant = "card",
  placement,
  articleSlug,
  heading = "Follow the walk",
}: {
  variant?: "card" | "footer";
  placement: SocialFollowPlacement;
  articleSlug?: string;
  heading?: string;
}) {
  if (variant === "footer") {
    return (
      <div
        aria-label="Follow on social"
        role="group"
        className="flex flex-col gap-3 text-sm sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8 sm:gap-y-3"
      >
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="type-caption text-muted">Acie Tran (Founder)</span>
          {founderLinks.map((link) => (
            <FooterLink key={`${link.account}-${link.platform}`} link={link} placement={placement} />
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="type-caption text-muted">Trailblaiz</span>
          {brandLinks.map((link) => (
            <FooterLink key={`${link.account}-${link.platform}`} link={link} placement={placement} />
          ))}
        </div>
      </div>
    );
  }

  const headingId = `social-follow-heading-${placement}${articleSlug ? `-${articleSlug}` : ""}`;

  return (
    <section
      aria-labelledby={headingId}
      className="rounded-tb-card border border-border bg-surface px-4 py-6 shadow-tb-inset sm:px-6"
    >
      <p className="type-caption text-accent-soft/90">Stay close</p>
      <h2
        id={headingId}
        className="mt-2 text-balance text-xl font-semibold tracking-tight text-primary"
      >
        {heading}
      </h2>
      <p className="mt-2 max-w-2xl text-pretty text-sm leading-relaxed text-secondary sm:text-base">
        Follow Acie Tran for the founder side of the walk, and Trailblaiz for notes on clearing your head and being present.
      </p>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <p className="type-caption text-muted">Acie Tran (Founder)</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {founderLinks.map((link) => (
              <PillLink
                key={`${link.account}-${link.platform}`}
                link={link}
                placement={placement}
                articleSlug={articleSlug}
              />
            ))}
          </div>
        </div>
        <div>
          <p className="type-caption text-muted">Trailblaiz</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {brandLinks.map((link) => (
              <PillLink
                key={`${link.account}-${link.platform}`}
                link={link}
                placement={placement}
                articleSlug={articleSlug}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
