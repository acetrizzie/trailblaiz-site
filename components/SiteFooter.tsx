import Link from "next/link";

import { BrandMark } from "@/components/BrandMark";
import { siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto flex w-full max-w-content flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="flex shrink-0 items-center rounded-tb-md outline-none ring-offset-2 ring-offset-background transition hover:opacity-90 focus-visible:ring-2 focus-visible:ring-white/40"
            aria-label="Trailblaiz home"
          >
            <BrandMark size={28} className="shrink-0" />
          </Link>
          <div className="text-sm text-muted">
            <p>© {new Date().getFullYear()} Trailblaiz · The smart journal for ambitious dads.</p>
            <p className="mt-1">Google Play coming in 2027.</p>
          </div>
        </div>
        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-secondary"
        >
          <Link className="hover:text-primary" href="/blog/">
            Blog
          </Link>
          <Link className="hover:text-primary" href="/#how">
            What&apos;s inside
          </Link>
          <Link className="hover:text-primary" href="/#signup">
            Join the newsletter
          </Link>
          <a className="hover:text-primary" href={siteConfig.privacyUrl}>
            Privacy
          </a>
          <a className="hover:text-primary" href={siteConfig.termsUrl}>
            Terms
          </a>
          <Link className="hover:text-primary" href="/#faq">
            FAQ
          </Link>
          <Link className="hover:text-primary" href="/support">
            Support
          </Link>
          <Link className="hover:text-primary" href="/accessibility">
            Accessibility
          </Link>
        </nav>
      </div>
    </footer>
  );
}
