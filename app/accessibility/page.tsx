import type { Metadata } from "next";

import { LegalPage } from "@/components/LegalPage";
import { accessibilitySections } from "@/lib/legal-content";

export const metadata: Metadata = {
  title: "Accessibility",
  description:
    "How Trailblaiz supports accessibility on our website and mobile app, and how to report barriers.",
  alternates: {
    canonical: "/accessibility/",
  },
};

export default function AccessibilityPage() {
  return (
    <LegalPage title="Accessibility Statement" sections={accessibilitySections} />
  );
}
