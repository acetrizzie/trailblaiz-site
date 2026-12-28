import { FaqAccordion } from "@/components/FaqAccordion";
import { getFaqPageJsonLd } from "@/lib/faq-content";
import { siteConfig } from "@/lib/site";

export function FaqSection() {
  return (
    <section
      id="faq"
      className="scroll-mt-24 border-t border-border-subtle py-14 sm:py-20"
      aria-labelledby="faq-heading"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getFaqPageJsonLd()),
        }}
      />
      <div className="mx-auto max-w-2xl px-4">
        <p className="type-caption text-center text-muted">FAQ</p>
        <h2
          id="faq-heading"
          className="mt-4 text-center text-balance text-2xl font-semibold leading-snug tracking-tight text-primary sm:text-3xl"
        >
          Common questions
        </h2>
        <p className="mx-auto mt-4 max-w-prose text-center text-pretty text-base leading-relaxed text-secondary">
          What Trailblaiz is, how it works, and how your data is handled.
        </p>

        <div className="mt-10">
          <FaqAccordion />
        </div>

        <p className="mt-10 text-center text-sm leading-relaxed text-muted">
          Still have questions?{" "}
          <a
            href="mailto:info@trailblaiz.me"
            className="text-link underline hover:text-accent"
          >
            Contact us
          </a>{" "}
          or read our{" "}
          <a
            href={siteConfig.privacyUrl}
            className="text-link underline hover:text-accent"
          >
            Privacy Policy
          </a>
          .
        </p>
      </div>
    </section>
  );
}
