import type { Metadata } from "next";

import { FaqSection } from "@/components/FaqSection";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers about Trailblaiz: how it works, walking, privacy, and who it's for.",
  alternates: {
    canonical: "/faq/",
  },
};

export default function FaqPage() {
  return (
    <main id="main-content" className="min-h-dvh">
      <SiteHeader />
      <FaqSection />
      <SiteFooter />
    </main>
  );
}
