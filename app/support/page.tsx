import type { Metadata } from "next";
import Link from "next/link";

import { SiteFooter } from "@/components/SiteFooter";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Support",
  description: "Get help with Trailblaiz: contact and app support.",
  alternates: {
    canonical: "/support/",
  },
};

export default function SupportPage() {
  return (
    <>
      <main id="main-content" className="min-h-dvh px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-2xl">
          <Link
            href="/"
            className="text-sm font-medium text-link hover:text-accent"
          >
            ← Back to home
          </Link>
          <h1 className="mt-6 text-3xl font-semibold tracking-tight text-primary">
            Support
          </h1>
          <p className="mt-4 text-base leading-relaxed text-secondary">
            Need help with Trailblaiz, billing, or your account? Email us. We
            read every message.
          </p>
          <p className="mt-8">
            <a
              href="mailto:info@trailblaiz.me"
              className="text-lg font-semibold text-primary underline decoration-white/30 underline-offset-4 hover:decoration-white/70"
            >
              info@trailblaiz.me
            </a>
          </p>
          <p className="mt-6 text-sm leading-relaxed text-secondary">
            Having trouble using Trailblaiz because of a disability or assistive
            technology? Email us with the subject line{" "}
            <span className="font-medium text-primary">Accessibility</span>. See
            our{" "}
            <Link href="/accessibility" className="underline hover:text-primary">
              Accessibility Statement
            </Link>{" "}
            for details.
          </p>
          <ul className="mt-10 space-y-3 text-sm text-muted">
            <li>
            <Link href="/#faq" className="hover:text-secondary">
              FAQ
            </Link>
            </li>
            <li>
              <a href={siteConfig.privacyUrl} className="hover:text-secondary">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href={siteConfig.termsUrl} className="hover:text-secondary">
                Terms of Service
              </a>
            </li>
            <li>
              <Link href="/accessibility" className="hover:text-secondary">
                Accessibility Statement
              </Link>
            </li>
            <li>
              In the app: Settings → Data for export, privacy links, and Delete
              Account.
            </li>
          </ul>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
