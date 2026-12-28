import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ArticleBody } from "@/components/ArticleBody";
import { ArticleCta } from "@/components/ArticleCta";
import { BlogArticleView } from "@/components/BlogAnalytics";
import { JsonLdScript } from "@/components/JsonLdScript";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { formatPostDate, getAllPosts, getPost, getRelatedPosts } from "@/lib/blog";
import { siteConfig } from "@/lib/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const url = `/blog/${post.slug}/`;
  const shareImage = post.ogImage || post.coverImage;
  const shareImageUrl = shareImage
    ? `${siteConfig.url}${shareImage}`
    : `${siteConfig.url}${siteConfig.ogImage}`;
  const shareImageAlt = shareImage ? post.coverAlt || post.title : siteConfig.ogImageAlt;
  const shareImageSize = post.ogImage
    ? { width: 1200, height: 630 }
    : shareImage
      ? { width: 1400, height: 788 }
      : { width: 1200, height: 630 };
  return {
    title: { absolute: post.metaTitle },
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.metaTitle,
      description: post.description,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [`${siteConfig.url}/author/acie-tran/`],
      images: [
        {
          url: shareImageUrl,
          width: shareImageSize.width,
          height: shareImageSize.height,
          alt: shareImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle,
      description: post.description,
      images: [shareImageUrl],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post);
  const pageUrl = `${siteConfig.url}/blog/${post.slug}/`;
  const shareImage = post.ogImage || post.coverImage;
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    mainEntityOfPage: pageUrl,
    author: {
      "@type": "Person",
      name: "Acie Tran",
      url: `${siteConfig.url}/author/acie-tran/`,
    },
    publisher: {
      "@type": "Organization",
      name: "Trailblaiz",
      url: `${siteConfig.url}/`,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}/trailblaiz-logo.png`,
      },
    },
    image: shareImage
      ? `${siteConfig.url}${shareImage}`
      : `${siteConfig.url}${siteConfig.ogImage}`,
  };

  return (
    <main id="main-content" className="min-h-dvh">
      <SiteHeader />
      <BlogArticleView articleSlug={post.slug} />
      <JsonLdScript data={articleLd} />
      <article className="px-4 py-10 sm:py-14">
        <div className="mx-auto w-full max-w-prose">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-primary">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/blog/" className="hover:text-primary">
                  Blog
                </Link>
              </li>
            </ol>
          </nav>

          <p className="mt-6 inline-flex rounded-tb-pill border border-border bg-surface-raised px-3 py-1 text-xs font-semibold text-secondary">
            {post.pillar}
          </p>
          <h1 className="mt-4 text-balance text-3xl font-semibold leading-tight tracking-tight text-primary sm:text-4xl">
            {post.title}
          </h1>
          <p className="mt-4 text-sm text-muted">
            <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>
            <span aria-hidden="true"> · </span>
            {post.readingTime}
            <span aria-hidden="true"> · </span>
            <Link href="/author/acie-tran/" className="text-link underline underline-offset-2 hover:text-accent">
              Acie Tran
            </Link>
          </p>

          {post.coverImage ? (
            <figure className="mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10 bg-surface">
              <img
                src={post.coverImage}
                alt={post.coverAlt || post.title}
                width={1400}
                height={788}
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </figure>
          ) : null}

          <ArticleBody post={post} />

          <ArticleCta articleSlug={post.slug} />

          {related.length > 0 ? (
            <section aria-labelledby="related-heading" className="mt-14">
              <h2 id="related-heading" className="text-2xl font-semibold tracking-tight text-primary">
                Related articles
              </h2>
              <ul className="mt-4 space-y-3">
                {related.map((item) => (
                  <li key={item.slug} className="rounded-tb-card border border-border bg-surface px-4 py-4 shadow-tb-inset">
                    <p className="type-caption text-accent-soft/90">{item.pillar}</p>
                    <Link
                      href={`/blog/${item.slug}/`}
                      className="mt-2 inline-block text-lg font-semibold text-primary hover:text-accent"
                    >
                      {item.title}
                    </Link>
                    <p className="mt-2 text-sm leading-relaxed text-secondary">{item.description}</p>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <p className="mt-10 text-sm leading-relaxed text-secondary">
            <Link href="/" className="text-link underline underline-offset-2 hover:text-accent">
              Trailblaiz home
            </Link>
            <span aria-hidden="true"> · </span>
            <Link href="/faq/" className="text-link underline underline-offset-2 hover:text-accent">
              FAQ
            </Link>
            <span aria-hidden="true"> · </span>
            <Link href="/blog/" className="text-link underline underline-offset-2 hover:text-accent">
              All articles
            </Link>
          </p>
        </div>
      </article>
      <SiteFooter />
    </main>
  );
}
