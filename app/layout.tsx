import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Suspense } from "react";

import { CookieConsent } from "@/components/CookieConsent";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { JsonLd } from "@/components/JsonLd";
import { PostHogAnalytics } from "@/components/PostHogAnalytics";
import { PostHogPageView } from "@/components/PostHogPageView";
import { siteConfig } from "@/lib/site";
import { PostHogProvider } from "./providers";
import "./globals.css";

const title = siteConfig.title;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: title,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  authors: [{ name: siteConfig.author.name, url: siteConfig.author.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  applicationName: siteConfig.name,
  category: "technology",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "./",
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.ogImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  icons: {
    icon: "/trailblaiz-logo.png",
    apple: "/trailblaiz-logo.png",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="dns-prefetch" href="https://www.youtube.com" />
        <link rel="preconnect" href="https://us.i.posthog.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-dvh antialiased">
        <PostHogProvider>
          <Suspense fallback={null}>
            <PostHogPageView />
          </Suspense>
          <PostHogAnalytics />
          <JsonLd />
          <script
            dangerouslySetInnerHTML={{
              __html: `(function(){try{var r=new URLSearchParams(window.location.search).get("ref");if(r)sessionStorage.setItem("trailblaiz_ref",r)}catch(e){}})();`,
            }}
          />
          <a
            href="#main-content"
            className="sr-only focus:fixed focus:left-4 focus:top-4 focus:z-toast focus:inline-block focus:h-auto focus:w-auto focus:overflow-visible focus:rounded-tb-md focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink-950 focus:outline-none"
          >
            Skip to main content
          </a>
          <ErrorBoundary>{children}</ErrorBoundary>
          <CookieConsent />
        </PostHogProvider>
      </body>
    </html>
  );
}
