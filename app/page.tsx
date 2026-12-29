import type { Metadata } from "next";

import { AppStoreDownload } from "@/components/AppStoreDownload";
import { CheckInCard } from "@/components/CheckInCard";
import { FaqSection } from "@/components/FaqSection";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { NewsletterSignup } from "@/components/NewsletterSignup";
import { WalkStatsCard } from "@/components/WalkStatsCard";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const FEATURES = [
  {
    label: "Dump it",
    detail: "Talk, type, or write on paper. Messy is fine.",
  },
  {
    label: "Daily insight",
    detail:
      "Sorts what you said into Wins, Heavy, Worth Noticing, and Call Back. Get your next move and what you can safely drop.",
  },
  {
    label: "Ask Your Journal",
    detail: "Ask anything. Get answers from your journal.",
  },
  {
    label: "Trails",
    detail:
      "Your goals and aspirations. Track what you're building, plus a monthly insight that shows how each trail moved.",
  },
  {
    label: "Connect your personal assistant",
    detail:
      "Coming soon: send the entries you choose to your personal assistant to execute tasks identified in your journal.",
  },
] as const;

const BELIEFS = [
  {
    lead: "Clear your head.",
    rest: "Say what's on your mind, see your patterns, and walk away a little lighter.",
  },
  {
    lead: "Stop carrying it alone.",
    rest: "A community of ambitious dads trying to do better and have your back is coming.",
  },
] as const;

const WHO_FOR = [
  {
    lead: "You overthink.",
    rest: "You second-guess yourself, and you need to see what's signal and what's just noise.",
  },
  {
    lead: "You're exhausted and short-fused.",
    rest: "You care about everything on your plate, but the weight is bleeding into your home, and you don't see an end to it.",
  },
  {
    lead: "You miss having your people around you.",
    rest: "The friends you used to see, the conversations that went past work and the weather.",
  },
] as const;

export default function HomePage() {
  return (
    <main id="main-content" className="min-h-dvh">
      <SiteHeader />
      <div
        id="header-elevate-sentinel"
        className="pointer-events-none h-px w-full"
        aria-hidden="true"
      />

      <section className="pb-16 pt-10 sm:pb-24 sm:pt-14 lg:pb-28">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-x-8 lg:gap-y-0">
            <div className="min-w-0 lg:col-span-6">
              <div className="w-full max-w-xl">
                <p className="inline-flex items-center gap-2 rounded-tb-pill border border-border bg-surface-raised px-3 py-1 text-xs font-semibold text-secondary">
                  Now on iPhone
                </p>
                <h1 className="type-display mt-5 w-full text-balance text-primary lg:font-bold">
                  Keep your ambitions. Don&apos;t lose your joy.
                </h1>
                <p className="mt-5 w-full text-pretty text-lg font-medium leading-relaxed text-primary/90 sm:text-xl">
                  Trailblaiz is the smart voice journal for ambitious men carrying too
                  much. Dump what&apos;s on your mind, see your patterns, and
                  walk away clearer.
                </p>
                <div className="mt-8 flex w-full flex-col gap-4 sm:flex-row sm:items-center">
                  <AppStoreDownload variant="badge" />
                </div>
                <p className="mt-3 text-sm text-muted">
                  Start with a 7-day free trial.
                </p>
                <p className="mt-2 text-sm font-medium text-secondary">
                  A community of dads is coming.
                </p>
                <p className="mt-1 text-sm text-muted">
                  Google Play coming in 2027.
                </p>
              </div>
            </div>

            <div
              id="building-trailblaiz"
              className="w-full max-w-md justify-self-center sm:max-w-lg lg:col-span-5 lg:col-start-8 lg:max-w-none lg:justify-self-end lg:pt-14"
            >
              <h2 className="sr-only">
                The Building of Trailblaiz (YouTube playlist)
              </h2>
              <div className="relative aspect-video w-full overflow-hidden rounded-tb-card border border-border bg-black shadow-tb-inset-soft">
                <iframe
                  loading="lazy"
                  className="absolute inset-0 h-full w-full border-0"
                  src="https://www.youtube.com/embed/videoseries?list=PLpZADKHt2EuMIC42trSzPJoj2_IAOyoAl"
                  title="The Building of Trailblaiz (YouTube playlist)"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="border-t border-border-subtle px-4 py-14 sm:py-20"
        aria-labelledby="loop-heading"
      >
        <div className="mx-auto max-w-prose">
          <h2
            id="loop-heading"
            className="text-balance text-2xl font-semibold leading-snug tracking-tight text-primary sm:text-3xl"
          >
            The intersection of ambition and presence.
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-secondary sm:text-lg">
            You show up. You provide. You take care of business. And somewhere
            in all that, the mental load piles up: the work that follows you
            home, the family guilt, the inner voices keeping you frozen. You
            care about every ball in the air, and can’t afford to drop a
            single one. You’re not alone.
          </p>
        </div>
      </section>

      <section
        className="border-t border-border-subtle px-4 py-14 sm:py-20"
        aria-labelledby="believe-heading"
      >
        <div className="mx-auto max-w-prose">
          <p className="type-caption text-muted">What we believe</p>
          <h2
            id="believe-heading"
            className="mt-3 text-balance text-2xl font-semibold leading-snug tracking-tight text-primary sm:text-3xl"
          >
            Responsibility matters. So does clarity.
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-secondary sm:text-lg">
            A man&apos;s gotta do what a man&apos;s gotta do. We get that. Dads
            still have a job to get done, and when your plate is full, joy can
            feel like a forgotten long shot. You don&apos;t have to dial back
            your ambitions. You just need somewhere to unload the weight before
            it costs you the reason you&apos;re doing it all for.
          </p>
          <ul className="mt-6 space-y-2.5">
            {BELIEFS.map((point) => (
              <li
                key={point.lead}
                className="rounded-tb-card border border-border bg-surface px-4 py-3 text-sm leading-relaxed text-muted shadow-tb-inset"
              >
                <span className="font-semibold text-primary">{point.lead}</span>{" "}
                {point.rest}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="border-t border-border-subtle px-4 py-14 sm:py-20"
        aria-labelledby="who-heading"
      >
        <div className="mx-auto max-w-prose">
          <p className="type-caption text-muted">Who it&apos;s for</p>
          <h2
            id="who-heading"
            className="mt-3 text-balance text-2xl font-semibold leading-snug tracking-tight text-primary sm:text-3xl"
          >
            Built for dads. Starting with dads like these.
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-secondary sm:text-lg">
            Trailblaiz is for dads who care deeply about their families and take
            their responsibilities seriously. Dads who think a lot, often
            overthink, and want a clearer head while they get the job done.
          </p>
          <ul className="mt-6 space-y-2.5">
            {WHO_FOR.map((point) => (
              <li
                key={point.lead}
                className="rounded-tb-card border border-border bg-surface px-4 py-3 text-sm leading-relaxed text-muted shadow-tb-inset"
              >
                <span className="font-semibold text-primary">{point.lead}</span>{" "}
                {point.rest}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-pretty text-base leading-relaxed text-secondary">
            Not a dad? Anyone who wants more from life is welcome here too.
          </p>
        </div>
      </section>

      <section
        id="how"
        className="scroll-mt-24 border-t border-border bg-gradient-to-b from-white/[0.05] to-transparent py-12 sm:py-16"
        aria-labelledby="how-heading"
      >
        <div className="mx-auto grid w-full max-w-content grid-cols-1 gap-10 px-4 lg:grid-cols-12 lg:items-center lg:gap-x-10">
          <div className="min-w-0 lg:col-span-5">
            <h2
              id="how-heading"
              className="text-balance text-2xl font-semibold leading-snug tracking-tight text-primary sm:text-3xl"
            >
              What&apos;s inside
            </h2>
            <div className="mt-6 space-y-2.5">
              {FEATURES.map((beat) => (
                <div
                  key={beat.label}
                  className="rounded-tb-card border border-border bg-surface px-4 py-3 shadow-tb-inset"
                >
                  <p className="text-sm font-semibold text-primary">
                    {beat.label}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {beat.detail}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              It&apos;s a smart AI journal that listens, remembers, and connects
              the dots in your thoughts.
            </p>
          </div>
          <div className="lg:col-span-7">
            <CheckInCard />
          </div>
        </div>
      </section>

      <section
        className="border-t border-border-subtle px-4 py-20 sm:py-24 lg:py-28"
        aria-labelledby="trails-heading"
      >
        <div className="mx-auto max-w-prose">
          <h2
            id="trails-heading"
            className="text-balance text-2xl font-semibold leading-snug tracking-tight text-primary/95 sm:text-3xl"
          >
            What you&apos;re building. Who you&apos;re becoming.
          </h2>
          <p className="mt-5 text-pretty text-base leading-relaxed text-secondary sm:text-lg">
            Trails hold the things you&apos;re building, prioritizing, and
            releasing. Think of them as goals you can set and the lens that
            Trailblaiz reads your entries with. Every journal feeds them, and
            your monthly insight shows how each trail moved.
          </p>
        </div>
      </section>

      <section
        id="walk"
        className="scroll-mt-24 border-t border-border bg-gradient-to-b from-white/[0.04] to-transparent py-16 sm:py-24"
        aria-labelledby="walk-heading"
      >
        <div className="mx-auto grid w-full max-w-content grid-cols-1 gap-10 px-4 lg:grid-cols-12 lg:items-center">
          <div className="min-w-0 lg:col-span-5">
            <p className="type-caption text-accent-soft/90">On a walk</p>
            <h2
              id="walk-heading"
              className="mt-3 text-balance text-2xl font-semibold leading-snug tracking-tight text-primary sm:text-3xl"
            >
              Ten minutes around the block. Lighter on the way back.
            </h2>
            <p className="mt-4 text-pretty text-base leading-relaxed text-secondary sm:text-lg">
              Get some fresh air, hit record, and say whatever&apos;s been
              circling your head. How the day felt. What you got done.
              What&apos;s still coming up. What you&apos;re looking forward to.
              What&apos;s feeling heavy. All of it. Just dump it. If you&apos;d
              rather stay on the couch, that works too.
            </p>
          </div>
          <div className="lg:col-span-7">
            <WalkStatsCard />
          </div>
        </div>
      </section>

      <section
        className="scroll-mt-24 border-t border-border-subtle px-4 py-16 sm:py-24"
        aria-labelledby="walk-journal-heading"
      >
        <div className="mx-auto max-w-prose">
          <h2
            id="walk-journal-heading"
            className="text-balance text-2xl font-semibold leading-snug tracking-tight text-primary sm:text-3xl"
          >
            Journaling while walking, without stopping to write
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-secondary sm:text-lg">
            Walking helps you come up with ideas. A 2014 Stanford study found
            walking boosted creative, idea-generating thinking compared with
            sitting, and a 2026 review of 23 studies backed that up.
          </p>
          <p className="mt-6 text-sm text-muted">
            Sources: Stanford (2014){" "}
            <a
              href="https://news.stanford.edu/stories/2014/04/walking-vs-sitting-042414"
              className="text-link underline hover:text-accent"
              target="_blank"
              rel="noopener noreferrer"
            >
              https://news.stanford.edu/stories/2014/04/walking-vs-sitting-042414
            </a>{" "}
            · PLOS One (2026){" "}
            <a
              href="https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0347878"
              className="text-link underline hover:text-accent"
              target="_blank"
              rel="noopener noreferrer"
            >
              https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0347878
            </a>
          </p>
        </div>
      </section>

      <section
        id="community"
        className="scroll-mt-24 border-t border-border bg-gradient-to-b from-white/[0.04] to-transparent px-4 py-16 sm:py-24"
        aria-labelledby="community-heading"
      >
        <div className="mx-auto max-w-prose">
          <p className="type-caption text-accent-soft/90">The Trailblaiz Community</p>
          <h2
            id="community-heading"
            className="mt-3 text-balance text-2xl font-semibold leading-snug tracking-tight text-primary sm:text-3xl"
          >
            You&apos;re not the only one.
          </h2>
          <p className="mt-4 text-pretty text-lg font-medium leading-relaxed text-primary/90 sm:text-xl">
            A community of dads clearing their heads, getting the job done, and
            walking their way back to joy. Together.
          </p>
          <p className="mt-4 text-pretty text-base leading-relaxed text-secondary sm:text-lg">
            Most dads don&apos;t need another thing to manage. They need a few
            other dads who get it. That&apos;s what we&apos;re building: a place
            to connect, compare notes, share what&apos;s working, and stop
            carrying it all by yourself.
          </p>
          <p className="mt-4 text-sm text-muted">Peer support, not therapy.</p>
          <div className="mt-6">
            <a
              href="#signup"
              className="tb-btn inline-flex min-h-11 items-center rounded-tb-button border border-border-strong bg-white/10 px-5 text-sm font-semibold text-primary hover:bg-white/16"
            >
              Join the newsletter for updates
            </a>
          </div>
        </div>
      </section>

      <section
        id="signup"
        className="scroll-mt-24 border-t border-border-subtle px-4 py-14 sm:py-20"
        aria-labelledby="signup-heading"
      >
        <div className="mx-auto max-w-2xl">
          <h2
            id="signup-heading"
            className="text-balance text-2xl font-semibold leading-snug tracking-tight text-primary sm:text-3xl"
          >
            A newsletter for dads finding clarity and joy again.
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-secondary sm:text-lg">
            Get first word when the dad community opens, plus practical ideas on
            clearing your head, making decisions and fatherhood, Trailblaiz app
            news, events, early access and offers.
          </p>
          <div className="mt-6 w-full max-w-xl">
            <NewsletterSignup />
          </div>
        </div>
      </section>

      <FaqSection />

      <section
        className="scroll-mt-24 border-t border-border-subtle py-14 sm:py-20"
        aria-labelledby="data-heading"
      >
        <div className="mx-auto max-w-2xl px-4">
          <h2
            id="data-heading"
            className="text-center text-balance text-2xl font-semibold leading-snug tracking-tight text-primary sm:text-3xl"
          >
            How your data is handled
          </h2>
          <div className="mx-auto mt-6 max-w-prose space-y-4 text-pretty text-base leading-relaxed text-secondary">
            <p>
              Your entries and insights are encrypted on our servers with
              AES-256. Our AI providers don&apos;t train on your entries.
            </p>
            <p>
              Voice recordings aren&apos;t stored on our servers; audio is
              transcribed and discarded.
            </p>
            <p>
              You own your entries. Export them anytime, or delete your account
              and its server data from Settings.
            </p>
          </div>
        </div>
      </section>

      <section id="story" className="scroll-mt-24 py-14 sm:py-20">
        <div className="mx-auto grid w-full max-w-content grid-cols-1 gap-10 px-4 lg:grid-cols-12 lg:items-center lg:gap-x-10">
          <div className="min-w-0 text-left lg:col-span-5">
            <p className="type-caption text-muted">Founder story</p>
            <h2 className="mt-4 text-balance text-2xl font-semibold leading-snug tracking-tight text-primary sm:text-3xl">
              I built this because I&apos;m a dad too.
            </h2>
            <div className="mt-6 max-w-prose space-y-4 text-pretty text-base leading-relaxed text-secondary">
              <p>
                I&apos;m a single dad and a deep thinker, which usually means my
                mind never really switches off. Trying to grow a business while
                working a nine-to-five, my ambitions were taking a lot out of
                me. Worst of all, they were taking away my ability to be a
                present, joyful father to my son.
              </p>
              <p>
                Then, early in 2026, I lost my nine-to-five, and my whole world
                flipped on its head.
              </p>
              <p>
                The only time I could escape it all was on my nightly walks once
                my son was in bed, talking things out to clear my head. It got
                lonely, carrying all of that by myself. And the voice notes
                piled up into one more overwhelming thing to manage, without the
                clarity I was hoping for.
              </p>
              <p>
                So I built Trailblaiz to help me organize my thoughts, see my
                patterns, and stay accountable to the man I needed to become for
                my family. Now it&apos;s with me on every walk. I let go of the
                day, speak gratitude and hope into the future, and slowly,
                I&apos;ve been finding my joy again.
              </p>
              <p>
                Leading the Ottawa Dads Group, the largest of its kind in
                Canada, showed me I was never the only one. So many of us carry
                this weight quietly, and none of us should have to carry it
                alone.
              </p>
              <p>
                My mission is simple: helping ambitious fathers find their joy
                again. I want other dads on this walk with me, and a community
                of fathers is coming so we can walk it together.
              </p>
              <p>Acie Tran, Founder of Trailblaiz</p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="relative mx-auto aspect-[9/16] w-full max-w-[260px] overflow-hidden rounded-[2rem] border border-border-subtle bg-black shadow-tb-inset-soft sm:max-w-[280px] lg:max-w-[300px]">
              <video
                controls
                playsInline
                preload="metadata"
                poster="/media/founder-intro-poster.webp"
                className="h-full w-full object-cover"
                aria-label="Acie Tran, founder of Trailblaiz, introducing Trailblaiz"
              >
                <source src="/media/founder-intro.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </section>

      <section id="early-access" className="py-14 sm:py-20">
        <div className="mx-auto w-full max-w-content px-4">
          <h2 className="text-balance text-2xl font-semibold tracking-tight text-primary sm:text-3xl lg:text-[clamp(1.875rem,2.4vw,2.25rem)]">
            The smart voice journal for ambitious men carrying too much.
          </h2>
          <p className="mt-3 max-w-2xl text-pretty text-secondary">
            Say what&apos;s on your mind out loud, and walk away a little lighter.
          </p>
          <div className="mt-6">
            <AppStoreDownload variant="badge" />
          </div>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-secondary">
            Using Trailblaiz? An honest App Store rating helps other people find
            it.{" "}
            <a
              href={siteConfig.reviewUrl}
              className="text-link underline hover:text-accent"
              target="_blank"
              rel="noopener noreferrer"
            >
              Rate Trailblaiz
            </a>
          </p>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-secondary">
            Want updates, early access and community news?{" "}
            <a href="#signup" className="text-link underline hover:text-accent">
              Join the newsletter
            </a>
            .
          </p>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
