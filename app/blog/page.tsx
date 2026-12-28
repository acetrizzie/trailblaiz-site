import type { Metadata } from "next";
import Link from "next/link";

import { NewsletterSignup } from "@/components/NewsletterSignup";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { formatPostDate, getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: {
    absolute: "Blog for Ambitious Dads | Trailblaiz",
  },
  description:
    "Practical notes for ambitious dads on journaling, presence, and clearing your head. Written by Acie Tran, founder of Trailblaiz.",
  alternates: {
    canonical: "/blog/",
  },
  openGraph: {
    type: "website",
    url: "/blog/",
    title: "Blog for Ambitious Dads | Trailblaiz",
    description:
      "Practical notes for ambitious dads on journaling, presence, and clearing your head. Written by Acie Tran, founder of Trailblaiz.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog for Ambitious Dads | Trailblaiz",
    description:
      "Practical notes for ambitious dads on journaling, presence, and clearing your head. Written by Acie Tran, founder of Trailblaiz.",
  },
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <main id="main-content" className="min-h-dvh">
      <SiteHeader />
      <section className="px-4 py-12 sm:py-16">
        <div className="mx-auto w-full max-w-prose">
          <p className="type-caption text-muted">Blog</p>
          <h1 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
            Notes for ambitious dads
          </h1>
          <p className="mt-4 text-pretty text-base leading-relaxed text-secondary sm:text-lg">
            Practical writing on journaling, presence, and getting a clearer head, from{" "}
            <Link href="/author/acie-tran/" className="text-link underline underline-offset-2 hover:text-accent">
              Acie Tran
            </Link>
            , founder of Trailblaiz.
          </p>

          <ul className="mt-10 space-y-4">
            {posts.map((post) => (
              <li key={post.slug}>
                <article className="rounded-tb-card border border-border bg-surface px-4 py-5 shadow-tb-inset sm:px-5">
                  <p className="type-caption text-accent-soft/90">{post.pillar}</p>
                  <h2 className="mt-2 text-balance text-xl font-semibold tracking-tight text-primary sm:text-2xl">
                    <Link href={`/blog/${post.slug}/`} className="hover:text-accent">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-2 text-sm text-muted">
                    <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>
                    <span aria-hidden="true"> · </span>
                    {post.readingTime}
                  </p>
                  <p className="mt-3 text-pretty text-base leading-relaxed text-secondary">
                    {post.description}
                  </p>
                  <p className="mt-4">
                    <Link
                      href={`/blog/${post.slug}/`}
                      className="text-sm font-semibold text-link underline underline-offset-2 hover:text-accent"
                    >
                      Read the article
                    </Link>
                  </p>
                </article>
              </li>
            ))}
          </ul>

          <section aria-labelledby="blog-newsletter-heading" className="mt-12">
            <h2 id="blog-newsletter-heading" className="text-xl font-semibold tracking-tight text-primary">
              A newsletter for dads finding clarity and joy again
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              Practical ideas, and first word when the dad community opens.
            </p>
            <div className="mt-4">
              <NewsletterSignup />
            </div>
          </section>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
