import type { ReactNode } from "react";

import { faqItems } from "@/lib/faq-content";

function FaqAnswer({ children }: { children: ReactNode }) {
  return (
    <div className="space-y-4 text-base leading-relaxed text-secondary [&_li]:pl-0.5 [&_p]:text-pretty [&_ul]:list-outside [&_ul]:list-disc [&_ul]:space-y-2.5 [&_ul]:pl-6 [&_ul]:marker:text-primary/60">
      {children}
    </div>
  );
}

export function FaqAccordion() {
  return (
    <div className="space-y-3">
      {faqItems.map((item, index) => (
        <details
          key={item.id}
          className="group rounded-tb-card border border-border bg-surface open:shadow-tb-card"
          {...(index === 0 ? { open: true } : {})}
        >
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-4 py-4 text-left font-semibold text-primary outline-none ring-offset-2 ring-offset-background transition hover:text-primary/90 focus-visible:rounded-tb-card focus-visible:ring-2 focus-visible:ring-white/40 [&::-webkit-details-marker]:hidden">
            <span className="text-pretty">{item.question}</span>
            <span
              className="mt-0.5 shrink-0 text-muted transition-transform duration-200 group-open:rotate-180"
              aria-hidden
            >
              ▾
            </span>
          </summary>
          <div className="border-t border-border px-4 pb-5 pt-4">
            <FaqAnswer>{item.answer}</FaqAnswer>
          </div>
        </details>
      ))}
    </div>
  );
}
