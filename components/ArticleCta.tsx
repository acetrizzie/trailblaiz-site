"use client";

import { useEffect } from "react";

import { AppStoreDownload } from "@/components/AppStoreDownload";
import { NewsletterSignup } from "@/components/NewsletterSignup";
import { SocialFollowCta } from "@/components/SocialFollowCta";
import {
  trackBlogAppStoreClick,
  trackBlogNewsletterSignup,
} from "@/components/BlogAnalytics";
import type { MidCta } from "@/lib/blog";

export const BLOG_NEWSLETTER_ANCHOR = "blog-newsletter";

export function MidArticleCta({
  articleSlug,
  midCta,
}: {
  articleSlug: string;
  midCta: MidCta;
}) {
  const headingId = `mid-cta-heading-${articleSlug}`;
  return (
    <aside
      aria-labelledby={headingId}
      className="my-10 rounded-tb-card border border-border bg-surface px-4 py-5 shadow-tb-inset sm:px-5"
    >
      {midCta.eyebrow ? (
        <p className="type-caption text-accent-soft/90">{midCta.eyebrow}</p>
      ) : null}
      <p
        id={headingId}
        className={`text-balance text-lg font-semibold leading-snug text-primary sm:text-xl ${midCta.eyebrow ? "mt-2" : ""}`}
      >
        {midCta.headline}
      </p>
      <p className="mt-2 text-pretty text-sm leading-relaxed text-secondary sm:text-base">
        {midCta.body}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
        <div
          aria-label={midCta.buttonLabel}
          onClick={() => trackBlogAppStoreClick(articleSlug, "mid_article")}
        >
          <AppStoreDownload variant="badge" />
        </div>
        <a
          href={`#${BLOG_NEWSLETTER_ANCHOR}`}
          className="text-sm text-link underline underline-offset-2 hover:text-accent"
        >
          Not ready yet? Get the weekly dad newsletter
        </a>
      </div>
      <p className="mt-3 text-xs text-muted">
        On the iPhone App Store. Free to try for 7 days.
      </p>
    </aside>
  );
}

export function ArticleCta({ articleSlug }: { articleSlug: string }) {
  useEffect(() => {
    const onJoined = () => trackBlogNewsletterSignup(articleSlug, "end_of_article");
    window.addEventListener("trailblaiz:joined", onJoined);
    return () => window.removeEventListener("trailblaiz:joined", onJoined);
  }, [articleSlug]);

  return (
    <div className="mt-14 space-y-4">
      <section
        aria-labelledby="article-cta-heading"
        className="rounded-tb-card border border-border bg-surface px-4 py-6 shadow-tb-card sm:px-6"
      >
        <p className="type-caption text-accent-soft/90">The smart journal for ambitious dads</p>
        <h2
          id="article-cta-heading"
          className="mt-2 text-balance text-2xl font-semibold tracking-tight text-primary"
        >
          Try Trailblaiz on iPhone
        </h2>
        <p className="mt-3 max-w-2xl text-pretty text-base leading-relaxed text-secondary">
          Trailblaiz is a smart journal built for walking and talking. Say what&apos;s on your mind, and it remembers who you are, surfaces the patterns you keep circling, and gives you one concrete next move.
        </p>
        <div
          className="mt-5"
          onClick={() => trackBlogAppStoreClick(articleSlug, "end_of_article")}
        >
          <AppStoreDownload variant="badge" />
        </div>
        <p className="mt-3 text-sm text-muted">
          Start with a 7-day free trial. Pro is $119.99 a year.
        </p>
        <p className="mt-1 text-sm text-muted">Google Play coming in 2027.</p>
      </section>

      <section
        id={BLOG_NEWSLETTER_ANCHOR}
        aria-labelledby="blog-newsletter-heading"
        className="scroll-mt-24 rounded-tb-card border border-border bg-surface-raised px-4 py-6 sm:px-6"
      >
        <h2
          id="blog-newsletter-heading"
          className="text-balance text-xl font-semibold tracking-tight text-primary"
        >
          Not ready to download yet? Join the weekly dad newsletter
        </h2>
        <p className="mt-2 max-w-2xl text-pretty text-sm leading-relaxed text-secondary sm:text-base">
          Practical notes for dads on clearing your head, being present, and finding a little more joy in an ordinary week.
        </p>
        <div className="mt-4">
          <NewsletterSignup />
        </div>
      </section>

      <SocialFollowCta variant="card" placement="blog_article" articleSlug={articleSlug} />
    </div>
  );
}
