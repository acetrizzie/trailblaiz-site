import type { ReactNode } from "react";

import { siteConfig } from "@/lib/site";

export type FaqItem = {
  id: string;
  question: string;
  answer: ReactNode;
  answerText: string;
};

export const faqItems: FaqItem[] = [
  {
    id: "what-is-trailblaiz",
    question: "What is Trailblaiz?",
    answerText:
      "Trailblaiz is the smart voice journal for ambitious men carrying too much, with a community coming. Say what's on your mind, and it turns that into your next move, rooted in your why.",
    answer: (
      <p>
        Trailblaiz is the smart voice journal for ambitious men carrying too much,
        with a community coming. Say what&apos;s on your mind, and it turns that into your next
        move, rooted in your why.
      </p>
    ),
  },
  {
    id: "ai-journal",
    question: "Is Trailblaiz an AI journal?",
    answerText:
      "Trailblaiz is a smart voice journal. It uses AI to remember what you said and turn that into valuable insights and your next move, rooted in your why.",
    answer: (
      <p>
        Trailblaiz is a smart voice journal. It uses AI to remember what you said
        and turn that into valuable insights and your next move, rooted in your
        why.
      </p>
    ),
  },
  {
    id: "only-for-dads",
    question: "Is Trailblaiz only for dads?",
    answerText:
      "Trailblaiz is built for dads first: dads who show up for their families and want a clearer head and a life that feels like their own. Not a dad? Anyone who wants more from life and is drowning in their responsibilities is welcome here too.",
    answer: (
      <p>
        Trailblaiz is built for dads first: dads who show up for their families
        and want a clearer head and a life that feels like their own. Not a dad?
        Anyone who wants more from life and is drowning in their
        responsibilities is welcome here too.
      </p>
    ),
  },
  {
    id: "community",
    question: "Is there a Trailblaiz community for dads?",
    answerText:
      "A community of dads is coming. Join the newsletter and we'll share community updates there. In the community, expect to participate in live discussions, connect on themes, have access to membership perks and more. This is peer support, not therapy.",
    answer: (
      <p>
        A community of dads is coming.{" "}
        <a href="/#signup" className="text-link underline hover:text-accent">
          Join the newsletter
        </a>{" "}
        and we&apos;ll share community updates there. In the community, expect to
        participate in live discussions, connect on themes, have access to
        membership perks and more. This is peer support, not therapy.
      </p>
    ),
  },
  {
    id: "voice-memo",
    question: "What's the difference between Trailblaiz and a voice memo?",
    answerText:
      "A voice memo is a recording you have to replay and sort yourself. Trailblaiz is a voice journal: you dump what's on your mind, and it turns that into a journal entry and your next move, rooted in your why.",
    answer: (
      <p>
        A voice memo is a recording you have to replay and sort yourself.
        Trailblaiz is a voice journal: you dump what&apos;s on your mind, and it
        turns that into a journal entry and your next move, rooted in your why.
      </p>
    ),
  },
  {
    id: "walking",
    question: "Do I have to walk?",
    answerText:
      "No. Walking helps a lot of people think, but the couch, the kitchen table, and the parked car all work. Talk, type, or write on paper.",
    answer: (
      <p>
        No. Walking helps a lot of people think, but the couch, the kitchen
        table, and the parked car all work. Talk, type, or write on paper.
      </p>
    ),
  },
  {
    id: "therapy",
    question: "Is Trailblaiz therapy?",
    answerText:
      "No. Trailblaiz is a journal. It isn't therapy and doesn't give medical advice.",
    answer: (
      <p>
        No. Trailblaiz is a journal. It isn&apos;t therapy and doesn&apos;t give
        medical advice.
      </p>
    ),
  },
  {
    id: "after-dump",
    question: "What happens after I dump it?",
    answerText:
      "You get an insight and your next move, rooted in your why. Your entries build into daily and monthly insights and your trails, so that next step comes from what you've already said.",
    answer: (
      <p>
        You get an insight and your next move, rooted in your why. Your entries
        build into daily and monthly insights and your trails, so that next step
        comes from what you&apos;ve already said.
      </p>
    ),
  },
  {
    id: "journal-every-day",
    question: "Do I have to journal every day?",
    answerText: "No. Use it when you feel the need to mental dump.",
    answer: <p>No. Use it when you feel the need to mental dump.</p>,
  },
  {
    id: "journal-while-walking",
    question: "Can you journal while walking?",
    answerText:
      "Yes. Put earbuds in, start one recording before you leave, and talk the whole way, messy and unedited. Trailblaiz is the voice journal you walk with: it turns that into a journal insight (audio summary included) and your next move.",
    answer: (
      <p>
        Yes. Put earbuds in, start one recording before you leave, and talk the
        whole way, messy and unedited. Trailblaiz is the voice journal you walk
        with: it turns that into a journal insight (audio summary included) and
        your next move.
      </p>
    ),
  },
  {
    id: "walking-helps-think",
    question: "Does walking really help you think?",
    answerText:
      "For coming up with ideas, yes. A 2014 Stanford study found walking boosted creative, divergent thinking compared with sitting, and a 2026 PLOS One review of 23 studies found a large effect. It found no clear benefit for picking the single best answer. Walk to generate ideas, then let Trailblaiz help you choose your next step.",
    answer: (
      <p>
        For coming up with ideas, yes. A 2014 Stanford study found walking
        boosted creative, divergent thinking compared with sitting, and a 2026
        PLOS One review of 23 studies found a large effect. It found no clear
        benefit for picking the single best answer. Walk to generate ideas, then
        let Trailblaiz help you choose your next step.
      </p>
    ),
  },
  {
    id: "cost",
    question: "How much does it cost?",
    answerText:
      "$119.99/year for Pro, after a 7-day free trial. Includes membership in the community when it launches.",
    answer: (
      <p>
        $119.99/year for Pro, after a 7-day free trial. Includes membership in
        the community when it launches.
      </p>
    ),
  },
  {
    id: "android",
    question: "Is Trailblaiz on Android?",
    answerText:
      "Not yet. Trailblaiz is on iPhone now, with a 7-day free trial. Google Play coming in 2027.",
    answer: (
      <p>
        Not yet. Trailblaiz is on iPhone now, with a 7-day free trial. Google
        Play coming in 2027.
      </p>
    ),
  },
  {
    id: "data-ownership",
    question: "Who owns my data?",
    answerText:
      "You do. Your journal entries are your content. You grant Trailblaiz a license to store and process them so the app can work, including sending text to AI providers to generate insights (see our Privacy Policy). You can export your data from the app anytime (Settings → Data). You can delete your account and associated server data from Settings → Delete Account. Uninstalling removes what's stored on that device. We don't sell your personal information. We don't use advertising trackers to follow you around the internet.",
    answer: (
      <>
        <p>
          <strong className="text-primary/90">You do.</strong> Your journal
          entries are your content. You grant Trailblaiz a license to store and
          process them so the app can work, including sending text to AI
          providers to generate insights (see our{" "}
          <a
            href={siteConfig.privacyUrl}
            className="text-link underline hover:text-accent"
          >
            Privacy Policy
          </a>
          ).
        </p>
        <p>
          You can export your data from the app anytime (Settings → Data). You
          can delete your account and associated server data from Settings →
          Delete Account. Uninstalling removes what&apos;s stored on that device.
        </p>
        <p>
          We don&apos;t sell your personal information. We don&apos;t use
          advertising trackers to follow you around the internet.
        </p>
      </>
    ),
  },
];

export function getFaqPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answerText,
      },
    })),
  };
}
