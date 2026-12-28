import type { Metadata } from "next";

import { NewsletterRedirect } from "./NewsletterRedirect";
import { NEWSLETTER_REDIRECT_SCRIPT } from "./redirect-target";

export const metadata: Metadata = {
  title: "Newsletter signup",
  robots: {
    index: false,
    follow: false,
  },
  alternates: {
    canonical: "https://trailblaiz.me/",
  },
};

export default function NewsletterRedirectPage() {
  return (
    <>
      <meta httpEquiv="refresh" content="3;url=/#signup" />
      <script dangerouslySetInnerHTML={{ __html: NEWSLETTER_REDIRECT_SCRIPT }} />
      <NewsletterRedirect />
    </>
  );
}
