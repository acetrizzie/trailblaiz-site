import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { JsonLdScript } from "@/components/JsonLdScript";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SocialFollowCta } from "@/components/SocialFollowCta";
import { formatPostDate, getAllPosts } from "@/lib/blog";
import { siteConfig } from "@/lib/site";

const title = "Acie Tran, Founder of Trailblaiz";
const description =
  "Acie Tran is the founder of Trailblaiz and a single dad. He leads the Ottawa Dads Group, the largest of its kind in Canada.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/author/acie-tran/" },
  openGraph: {
    type: "profile",
    url: "/author/acie-tran/",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function AuthorPage() {
  const posts = getAllPosts();
  const personLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteConfig.url}/author/acie-tran/#person`,
    name: "Acie Tran",
    jobTitle: "Founder of Trailblaiz",
    url: `${siteConfig.url}/author/acie-tran/`,
    image: `${siteConfig.url}/founder-acie.webp`,
    description:
      "Acie Tran is a single dad with one son and the founder of Trailblaiz. He leads the Ottawa Dads Group, the largest of its kind in Canada.",
    worksFor: {
      "@type": "Organization",
      name: "Trailblaiz",
      url: `${siteConfig.url}/`,
    },
    sameAs: [
      siteConfig.social.linkedin,
      siteConfig.social.founder.instagram,
      siteConfig.social.founder.youtube,
    ],
  };

  return (
    <main id="main-content" className="min-h-dvh">
      <SiteHeader />
      <JsonLdScript data={personLd} />
      <article className="px-4 py-12 sm:py-16">
        <div className="mx-auto grid w-full max-w-content grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <Image
              src="/founder-acie.webp"
              alt="Acie Tran, founder of Trailblaiz"
              width={677}
              height={677}
              className="h-auto w-full max-w-sm rounded-tb-card border border-border object-cover shadow-tb-card"
              priority
            />
          </div>
          <div className="min-w-0 lg:col-span-8">
            <p className="type-caption text-muted">Author</p>
            <h1 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
              Acie Tran, Founder of Trailblaiz
            </h1>
            <p className="mt-4 text-balance text-xl font-semibold text-primary">
              I built this because I&apos;m a dad too.
            </p>
            <div className="mt-6 max-w-prose space-y-4 text-pretty text-base leading-relaxed text-secondary sm:text-lg">
              <p>
                I&apos;m a single dad and a deep thinker, which usually means my mind never really switches off. Trying to grow a business while working a nine-to-five, my ambitions were taking a lot out of me. Worst of all, they were taking away my ability to be a present, joyful father to my son.
              </p>
              <p>
                Then, early in 2026, I lost my nine-to-five, and my whole world flipped on its head.
              </p>
              <p>
                The only time I could escape it all was on my nightly walks once my son was in bed, talking things out to clear my head. It got lonely, carrying all of that by myself. And the voice notes piled up into one more overwhelming thing to manage, without the clarity I was hoping for.
              </p>
              <p>
                So I built Trailblaiz to help me organize my thoughts, see my patterns, and stay accountable to the man I needed to become for my family. Now it&apos;s with me on every walk. I let go of the day, speak gratitude and hope into the future, and slowly, I&apos;ve been finding my joy again.
              </p>
              <p>
                Leading the Ottawa Dads Group, the largest of its kind in Canada, showed me I was never the only one. So many of us carry this weight quietly, and none of us should have to carry it alone.
              </p>
              <p>
                My mission is simple: helping ambitious fathers find their joy again. I want other dads on this walk with me, and a community of fathers is coming so we can walk it together.
              </p>
            </div>

            <div className="mt-10 max-w-prose">
              <SocialFollowCta variant="card" placement="author_page" />
            </div>

            <section aria-labelledby="author-articles-heading" className="mt-12 max-w-prose">
              <h2 id="author-articles-heading" className="text-2xl font-semibold tracking-tight text-primary">
                Articles by Acie Tran
              </h2>
              <ul className="mt-4 space-y-3">
                {posts.map((post) => (
                  <li key={post.slug} className="rounded-tb-card border border-border bg-surface px-4 py-4 shadow-tb-inset">
                    <Link
                      href={`/blog/${post.slug}/`}
                      className="text-lg font-semibold text-primary hover:text-accent"
                    >
                      {post.title}
                    </Link>
                    <p className="mt-1 text-sm text-muted">
                      <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>
                      <span aria-hidden="true"> · </span>
                      {post.readingTime}
                    </p>
                  </li>
                ))}
              </ul>
            </section>

            <p className="mt-8 text-sm text-secondary">
              <Link href="/" className="text-link underline underline-offset-2 hover:text-accent">
                Trailblaiz home
              </Link>
              <span aria-hidden="true"> · </span>
              <Link href="/blog/" className="text-link underline underline-offset-2 hover:text-accent">
                Blog
              </Link>
            </p>
          </div>
        </div>
      </article>
      <SiteFooter />
    </main>
  );
}
