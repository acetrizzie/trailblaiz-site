"use client";

import { useEffect } from "react";
import posthog from "posthog-js";

import { hasAnalyticsConsent } from "@/lib/analytics-consent";

export type BlogCtaPlacement = "mid_article" | "end_of_article";

function canCapture(): boolean {
  if (typeof window === "undefined") return false;
  if (process.env.NODE_ENV !== "production") return false;
  if (!process.env.NEXT_PUBLIC_POSTHOG_KEY) return false;
  return hasAnalyticsConsent();
}

export function BlogArticleView({ articleSlug }: { articleSlug: string }) {
  useEffect(() => {
    if (!canCapture()) return;
    posthog.capture("blog_article_view", { article_slug: articleSlug });
  }, [articleSlug]);

  return null;
}

export function trackBlogAppStoreClick(
  articleSlug: string,
  placement: BlogCtaPlacement = "end_of_article",
) {
  if (!canCapture()) return;
  posthog.capture("blog_app_store_click", { article_slug: articleSlug, placement });
}

export function trackBlogNewsletterSignup(
  articleSlug: string,
  placement: BlogCtaPlacement = "end_of_article",
) {
  if (!canCapture()) return;
  posthog.capture("blog_newsletter_signup", { article_slug: articleSlug, placement });
}
