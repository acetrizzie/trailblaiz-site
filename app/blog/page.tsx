import type { Metadata } from "next";
import { Anton, Inter } from "next/font/google";
import Link from "next/link";

import { NewsletterSignup } from "@/components/NewsletterSignup";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { formatPostDate, getAllPosts } from "@/lib/blog";

import "./blog-index.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-anton",
});

const inter = Inter({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});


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
  const [featured, ...rest] = posts;

  return (
    <div className={`tb-blog-index ${anton.variable} ${inter.variable}`}>
    <main id="main-content" className="min-h-dvh">
      <SiteHeader />
      <section className="px-4 pb-16 pt-12 sm:pb-24 sm:pt-16">
        <div className="mx-auto w-full max-w-content">
          <header className="max-w-4xl">
            <p className="inline-flex items-center gap-2 rounded-tb-pill border border-border bg-surface-raised px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-secondary">
              Blog
            </p>
            <h1 className="tb-blog-title mt-6 text-primary">
              Notes for <span className="tb-blog-hl">ambitious dads</span>
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg font-medium leading-relaxed text-primary/90 sm:text-xl">
              Practical writing on journaling, presence, and getting a clearer head.
            </p>
          </header>

          {featured ? (
            <article className="group mt-12 overflow-hidden rounded-tb-2xl border border-border bg-surface shadow-tb-card transition-colors hover:border-border-strong md:mt-14 md:grid md:grid-cols-2">
              <Link
                href={`/blog/${featured.slug}/`}
                aria-hidden="true"
                tabIndex={-1}
                className="relative block aspect-[16/9] overflow-hidden bg-surface-raised md:aspect-auto md:min-h-[24rem]"
              >
                {featured.coverImage ? (
                  <img
                    src={featured.coverImage}
                    alt={featured.coverAlt || featured.title}
                    width={1400}
                    height={788}
                    loading="eager"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : null}
              </Link>
              <div className="flex flex-col justify-center px-5 py-6 sm:px-8 sm:py-10">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex rounded-tb-pill border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-accent-soft">
                    Latest
                  </span>
                  <p className="type-caption text-accent-soft/90">{featured.pillar}</p>
                </div>
                <h2 className="mt-4 text-balance text-2xl font-bold leading-tight tracking-tight text-primary sm:text-3xl lg:text-4xl">
                  <Link href={`/blog/${featured.slug}/`} className="hover:text-accent">
                    {featured.title}
                  </Link>
                </h2>
                <p className="mt-3 text-sm text-muted">
                  <time dateTime={featured.publishedAt}>{formatPostDate(featured.publishedAt)}</time>
                  <span aria-hidden="true"> · </span>
                  {featured.readingTime}
                </p>
                <p className="mt-4 text-pretty text-base leading-relaxed text-secondary sm:text-lg">
                  {featured.description}
                </p>
                <p className="mt-6">
                  <Link
                    href={`/blog/${featured.slug}/`}
                    className="tb-btn inline-flex min-h-11 items-center rounded-tb-button border border-border-strong bg-white/10 px-5 text-sm font-semibold text-primary hover:bg-white/15"
                  >
                    Read the article
                  </Link>
                </p>
              </div>
            </article>
          ) : null}

          {rest.length > 0 ? (
            <ul className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {rest.map((post) => (
                <li key={post.slug}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-tb-2xl border border-border bg-surface shadow-tb-card transition-colors hover:border-border-strong">
                    <Link
                      href={`/blog/${post.slug}/`}
                      aria-hidden="true"
                      tabIndex={-1}
                      className="relative block aspect-[16/9] overflow-hidden bg-surface-raised"
                    >
                      {post.coverImage ? (
                        <img
                          src={post.coverImage}
                          alt={post.coverAlt || post.title}
                          width={1400}
                          height={788}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      ) : null}
                    </Link>
                    <div className="flex flex-1 flex-col px-5 py-5 sm:px-6 sm:py-6">
                      <p className="type-caption text-accent-soft/90">{post.pillar}</p>
                      <h2 className="mt-2 text-balance text-xl font-bold leading-snug tracking-tight text-primary sm:text-2xl">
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
                      <p className="mt-auto pt-5">
                        <Link
                          href={`/blog/${post.slug}/`}
                          className="text-sm font-semibold text-link underline underline-offset-2 hover:text-accent"
                        >
                          Read the article
                        </Link>
                      </p>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          ) : null}

          <section
            aria-labelledby="blog-newsletter-heading"
            className="mt-14 rounded-tb-2xl border border-border bg-surface-raised px-5 py-7 sm:px-8 sm:py-8"
          >
            <h2 id="blog-newsletter-heading" className="text-balance text-xl font-semibold tracking-tight text-primary sm:text-2xl">
              A newsletter for dads finding clarity and joy again
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary sm:text-base">
              Practical ideas, and first word when the dad community opens.
            </p>
            <div className="mt-4 max-w-xl">
              <NewsletterSignup />
            </div>
          </section>
        </div>
      </section>
      <SiteFooter />
    </main>
    </div>
  );
}
