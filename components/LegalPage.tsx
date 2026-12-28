import Link from "next/link";

import { SiteFooter } from "@/components/SiteFooter";

type Section = { title: string; body: string };

export function LegalPage({
  title,
  sections,
}: {
  title: string;
  sections: readonly Section[];
}) {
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
            {title}
          </h1>
          <div className="mt-10 space-y-8">
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="text-lg font-semibold text-primary/90">
                  {section.title}
                </h2>
                <div className="mt-2 space-y-3 text-base leading-relaxed text-secondary whitespace-pre-line">
                  {section.body}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
