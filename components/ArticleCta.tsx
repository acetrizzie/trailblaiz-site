"use client";

import { useEffect } from "react";

import { AppStoreDownload } from "@/components/AppStoreDownload";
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
          className="inline-flex min-h-11 items-center text-sm font-medium text-link underline underline-offset-2 hover:text-accent"
        >
          Get the free guide for dads
        </a>
      </div>
      <p className="mt-3 text-xs text-muted">
        On the iPhone App Store. Free to try for 7 days.
      </p>
    </aside>
  );
}

export function BlogGuideCta() {
  return (
    <section
      id={BLOG_NEWSLETTER_ANCHOR}
      aria-labelledby="blog-newsletter-heading"
      className="scroll-mt-24 rounded-tb-card border border-[rgba(168,85,247,0.4)] bg-[rgba(168,85,247,0.1)] px-4 py-5 shadow-tb-card sm:px-8 sm:py-8"
    >
      <div className="grid grid-cols-[80px_minmax(0,1fr)] items-center gap-x-4 gap-y-5 sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-x-7 sm:gap-y-0">
        <img
          src="/blog/how-to-get-unstuck-guide-thumb-v1.webp"
          alt="Cover of How to Get Unstuck: A Guide for Ambitious Dads"
          width={198}
          height={318}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full rounded-md border border-border-strong shadow-tb-card sm:row-span-2 sm:self-center"
        />
        <div className="min-w-0 sm:self-end">
          <h2
            id="blog-newsletter-heading"
            className="text-balance text-2xl font-bold leading-tight tracking-tight text-primary sm:text-3xl"
          >
            How to Get Unstuck: A Guide for Ambitious Dads
          </h2>
          <p className="mt-2 text-pretty text-sm leading-relaxed text-secondary sm:mt-3 sm:text-lg">
            Five small, practical ways to make room for yourself again.
          </p>
        </div>
        <div className="col-span-2 min-w-0 sm:col-span-1 sm:col-start-2 sm:mt-5 sm:self-start">
          <a
            href="https://trailblaiz.kit.com/cef280b780?utm_source=website&utm_medium=blog&utm_campaign=unstuck&utm_content=blog"
            className="tb-btn inline-flex min-h-12 w-full items-center justify-center rounded-tb-button bg-accent-strong px-7 py-3 text-base font-semibold text-white hover:bg-[#6d28d9] sm:w-auto"
          >
            Get the free guide
          </a>
          <p className="mt-3 text-xs leading-relaxed text-muted">
            You&apos;ll also get our Sunday newsletter. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  );
}

export function BlogAppDownloadCta({ onAppStoreClick }: { onAppStoreClick?: () => void }) {
  return (
    <section
      aria-labelledby="article-cta-heading"
      className="rounded-tb-card border border-border-subtle px-4 py-4 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:px-5"
    >
      <div className="min-w-0">
        <h2 id="article-cta-heading" className="text-balance text-base font-medium leading-snug text-secondary">
          The smart voice journal for ambitious men carrying too much.
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-muted">
          Start with a 7-day free trial. Pro is $119.99 a year.
        </p>
        <p className="mt-1 text-xs leading-relaxed text-muted">Google Play coming in 2027.</p>
      </div>
      <div className="mt-3 shrink-0 sm:mt-0" onClick={onAppStoreClick}>
        <AppStoreDownload variant="badge" />
      </div>
    </section>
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
      <BlogGuideCta />
      <BlogAppDownloadCta
        onAppStoreClick={() => trackBlogAppStoreClick(articleSlug, "end_of_article")}
      />

      <SocialFollowCta variant="card" placement="blog_article" articleSlug={articleSlug} />
    </div>
  );
}
