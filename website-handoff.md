# Trailblaiz website copy update: handoff for Cursor

Repo: `~/Desktop/TrailblaizApp/trailblaiz` (acetrizzie/Trailblaiz, branch `main`, Next.js)
Scope: copy only. Don't change layout, components, styling, or analytics. Keep existing section ids so anchors keep working.

## What changes, by file

### app/page.tsx
1. **Hero** (`<h1>` around line 67, plus the subhead and signup button below it): replace with the Hero copy below. Pick option A or B for the headline.
2. **How it works** (`#how`, ~line 122): replace the current four beats (Get it out / Make sense of it / Your clearest next move / Your journal compounds) with the three steps below. If the component expects four cards, drop the fourth one.
3. **AI section** (`#ai-heading`, ~line 166): replace it with the Three pillars section (journal, personal assistant, coach), framed as one job.
4. **Walk section** (`#walk`, ~line 215): keep it if Andy wants. Its copy doesn't conflict, but cut any line that sounds like fitness tracking.
5. **What section** (`#what`, ~line 247): fold it into the pillars or remove it. It repeats the old "journal you walk with, for the load" pitch.
6. **Founder story** (`#story`, ~line 276): replace with the new founder story. It says "losing my job" and "parenting", and drops "single father".
7. **Final CTA / signup** (`#early-access`, ~line 307): replace the heading with the new close, and keep the existing signup form and the Android note.
8. **New Pricing block:** add before the FAQ or inside `#early-access`. $119.99/year, 7-day free trial.
9. **New data section:** add the two approved lines below (they can sit near the FAQ).

### lib/faq-content.tsx
- **Replace these answers:** "Do I have to journal every day?", "Do I have to walk to journal?", "How is Trailblaiz different from ChatGPT or Claude?" (new short versions are below).
- **Add:** "Will it send me reminders?", "What does 'coach' mean here?", "How much does it cost?"
- **Remove or rewrite:** "Is my journal private? Can anyone else read it?" and the "Private and locked down" bullet in the paper-and-pen answer. Banned words: safe, secure, private, end-to-end, "only you can read it". Use only the two approved data lines.
- **Check:** "Who owns my data?" can stay, as long as it doesn't use the banned words.

### lib/site.ts
- `title`: `Trailblaiz | AI Voice Journal App. Just Walk and Talk.` (keeps the "AI voice journal app" category phrase for search)
- `description`: `Your journal, personal assistant and coach in one. Just walk and talk. Trailblaiz catches your tasks and calendar items and hands you your next move.`
- `tagline`: keep "The Journal You Walk With" or change it to "Just walk and talk." (Andy's call)
- `keywords`: add "AI voice journal app", "voice journal", "personal assistant", "coach", "walk and talk", "journaling while walking", "tasks", "calendar". Remove "unprocessed mental load" and "get it out".

## Technical SEO fixes (do these too)
1. **Clean URLs 404.** /faq, /privacy, /terms, /support and /accessibility 404; only the .html versions load. Fix it so the clean URLs work, either with `trailingSlash: true` in next.config.ts for the static export or with host rewrites/redirects, whichever fits how the site is hosted (check `public/_headers` and the host). Make sure sitemap URLs match what actually loads.
2. **FAQ canonical.** /faq currently canonicals to the homepage. Give /faq its own self-referencing canonical. Add FAQPage structured data built from `lib/faq-content.tsx` if it isn't there already.
3. **Homepage structured data** (`components/JsonLd.tsx`): change operating system from Web to iOS only (Android isn't publicly live yet; keep the existing Android email signup note on the page), set the offer to 119.99 USD per year, and remove PreOrder availability. Don't add ratings or reviews.
4. Rebuild `out/` afterward and confirm /faq, /privacy, /terms, /support, /accessibility and the sitemap all resolve.

### copy-draft.md
Older draft. Leave it alone or replace it with this file.

## Rules for anything Cursor writes
- No safe, secure, private, end-to-end, or "only you can read it".
- No therapy or medical claims. "Coach" means goals and accountability only.
- No reminders or nudges. Tasks sit in a list and timed items go on the calendar.
- Nothing about working with your AI assistant as if it's live. Leave it out.
- Don't promise the first-walk debrief in the trial. It isn't built.
- Say "government job", never "9-to-5".

---

# The copy

## Hero
Headline option B (carrying too much): Carrying too much? Just walk and talk.
Subhead option B: Trailblaiz is your journal, personal assistant and coach in one. It captures your tasks and calendar items so no balls drop, then hands you the one next move worth your focus. No checklists. No nagging.

Headline: Your journal, personal assistant and coach. All in one walk.
Subhead: Just walk and talk. Trailblaiz journals it, captures your tasks and calendar items so no balls drop, then hands you the one next move worth your focus. No checklists. No nagging. Just focus and clarity.
CTA: Start your 7-day free trial
Microcopy: 7 days free, then $119.99/year. Cancel anytime.

## How it works
1. Walk and talk. Say what's on your mind, exactly as it comes. Messy is fine. Typing works too.
2. Nothing drops. Trailblaiz journals it and captures your tasks and calendar items, so the balls you're juggling are held for you.
3. Focus on one move. Out of everything you said, it hands you the one next move worth your focus. No checklists, no nagging. Then go do it.

## Three pillars (one job)
Intro: One walk does three jobs. You only do the talking.

Your journal. Every walk becomes an entry you can come back to. Trailblaiz remembers what keeps coming up across weeks and months, so you see the pattern before it runs you.

Your personal assistant. The tasks buried in your thinking get captured, and anything with a time goes straight onto your calendar. No balls drop, and nothing nags you. It's there when you look.

Your coach. Set the goals that matter to you. Trailblaiz keeps your next move pointed at them and holds you to what you said you'd do.

## Founder story
Headline: I was carrying too much.
Parenting. Losing my job. Building a business from scratch. And underneath all of it, my own worries, panics, and self-doubt, running on a loop with nowhere to land.

I tried pouring it into ChatGPT. It was helpful in the moment, but it never connected the dots between one conversation and the next, and it never moved me forward.

The only place my head went quiet was on a walk. So I built Trailblaiz around the walk.

Trailblaiz is what I wish I'd had. You walk and talk, and it journals it, remembers what keeps coming up, and catches your tasks and calendar items so no balls drop. Then it hands you the one next move worth your focus. No checklists. No nagging. Just focus and clarity, and a coach that keeps you accountable to the goals you set.

Just walk and talk.
— Acie Tran, Founder of Trailblaiz

## How your data is handled
Your journal entries and AI insights are encrypted at rest on our servers with AES-256.
Voice recordings aren't stored on our servers; audio is transcribed and discarded.
You own your entries. Export them anytime, or delete your account and its server data from Settings.

## Pricing
Trailblaiz Pro: $119.99/year
Start with a 7-day free trial. Journal, memory, tasks, calendar items, goals, and your next move are all included.

## FAQ
Do I have to walk?
No. Walking helps a lot of people think, but the couch, the kitchen table, and the parked car all work. Talk or type, wherever you are.

Will it send me reminders?
No. Your tasks are captured and waiting when you look, and anything with a time goes on your calendar. No checklists to tick, no nudges, no nagging.

What does "coach" mean here?
Goals and accountability. You set what matters, and Trailblaiz keeps your next move pointed at it. It isn't therapy and doesn't give medical advice.

How is this different from ChatGPT?
ChatGPT starts fresh most of the time. Trailblaiz remembers what keeps coming up across weeks and months, and turns it into tasks, calendar items, and a next move instead of a chat thread.

Do I have to journal every day?
No streaks, no guilt. Use it when you need to talk it out. The more you use it, the sharper it gets.

How much does it cost?
$119.99/year for Pro, after a 7-day free trial.

## Final CTA
Headline: You don't need more apps, or to keep re-explaining yourself to the tools you already use.
Subhead: Just walk and talk, and watch your life move forward.
CTA: Start your 7-day free trial

---

## ADDENDUM (Oct 19 2026): Walking section + 2 FAQ answers (approved by Andy)
The site stays a one-pager. There is NO /walk-and-talk page.

### app/page.tsx: new block directly below the existing walk section (#walk), below the fold
H2: Journaling while walking, without stopping to write
Body: Walking helps you come up with ideas. A 2014 Stanford study found walking boosted creative, idea-generating thinking compared with sitting, and a 2026 review of 23 studies backed that up. What walking doesn't do is pick the one that matters. So talk it out as you go, and Trailblaiz hands you the one next move worth your focus.
Bullets:
- Earbuds in, start before you leave.
- Say it exactly as it comes. Messy is fine.
- End with: "So the thing that matters is…"
Small source line: Sources: Stanford (2014) https://news.stanford.edu/stories/2014/04/walking-vs-sitting-042414 · PLOS One (2026) https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0347878

### lib/faq-content.tsx: add both next to "Do I have to walk?" (include them in the FAQPage schema, word for word)
Q: Can you journal while walking?
A: Yes. Put earbuds in, start one recording before you leave, and talk the whole way, messy and unedited. Before you get home, say one sentence like "So the thing that matters is…" to give the walk an end. Trailblaiz turns it into a journal entry and one next move worth your focus.

Q: Does walking really help you think?
A: For coming up with ideas, yes. A 2014 Stanford study found walking boosted creative, divergent thinking compared with sitting, and a 2026 PLOS One review of 23 studies found a large effect. It found no clear benefit for picking the single best answer. Walk to generate ideas, then let Trailblaiz help you choose the next move.

---

## ADDENDUM 2 (Oct 19 2026): iOS is live. Live-launch swaps (approved by Andy)
App Store link (all download buttons): https://apps.apple.com/app/trailblaiz/id6761481117
Review link: https://apps.apple.com/app/id6761481117?action=write-review

1. Header "Pre-launch" badge becomes: Now on iPhone
2. Every "App Store / Coming soon" button and the "Get the app" link in the nav become the official "Download on the App Store" badge (alt text: Download on the App Store), linking to the App Store link above.
3. The waitlist block becomes Android-only:
   Heading: On Android? Join the waitlist.
   Helper: Sign up with the email on your Google Play account, and we'll let you know when Trailblaiz comes to Android.
   Keep the existing email signup form as is. Footer link "Waitlist" becomes "Android waitlist".
4. New line below the final download button:
   Using Trailblaiz? An honest App Store rating helps other people find it.
   Link text: Rate Trailblaiz, pointing to the review link above.
   Honest rating only: no stars, no incentives.
Do not add founder pricing to the site.
