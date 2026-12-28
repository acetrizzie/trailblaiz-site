# Trailblaiz — site copy reference

**Status:** Wired to the landing preview (`app/page.tsx`) — Aug 2026. Aligns with app as of Aug 2026.

**Purpose:** Single source for landing, SEO, ads, and UGC hooks. Update here, then wire `app/page.tsx`, `lib/site.ts`, `CheckInCard.tsx`, FAQ.

---

## Product honesty (do not market what isn’t shipped)

| In the app now | Not on the homepage yet |
|----------------|-------------------------|
| Voice (or type) dump → insight: themes, patterns, Worth Noticing, next move | Community challenges (parked in Settings, `COMMUNITY_SURFACED = false`) |
| Silent walk detection; thinking minutes + **steps** + thoughts walked | “Challenges completed” as a metric |
| Share card: minutes + steps (“walked it out”) | Walk credits / renewal discounts (retired) |
| Pocket lock + spoken cue if headphones drop | “Start Walk Mode” (does not exist; detection is silent) |
| Trails, Ask, weekly/monthly memory | A public feed of journals |

**Steps stay.** The line is not “track walks, not steps.” The Walk screen and share card both show steps. Marketing should too — as the physical companion to thinking time, not as a fitness pitch.

**Challenges stay off the homepage** until Community is surfaced. One quiet “later” line is fine. A hero metric of “Challenges completed: 3” is a lie.

---

## Brand philosophy

**The Journal You Walk With.**

Walking is the ritual and the metaphor. The product is going from “I have all this in my head” to “Okay. I know what matters.”

Journaling, walking, and AI are mechanisms. Do not sell them as the outcome.

**Strategic shift**

| Old site | New site |
|----------|----------|
| Here’s the problem with open loops. Here’s our system. | You have a lot in your head. Take it for a walk. We’ll help you see what’s actually going on. |
| Dump → Detect → Decide (operator architecture) | Get it out → Make sense of it → Figure out what’s next |
| Voice-first productivity for overloaded operators | A journal you talk to. Walking is how it looks. Clarity is what it does. |

**Category line (never replace):** The Journal You Walk With.  
**Hero subhead (acquisition, not the H1):** Talk it out. Quiet the overthinking. Get clear on what matters.  
**Acquisition language (campaigns, ads, UGC):** overthinking, overwhelm, decisions, stuckness.

Do **not** become: THE WALKING APP FOR OVERTHINKERS. Overthinking lives in the subhead and ads. The H1 stays the brand.

---

## Voice

**Do:**
- Take it for a walk. Talk it out. Too much in your head.
- Noise, blind spots, overthinking — the mess inside, not the operator system.
- Get clearer on what matters. What deserves your attention.
- Walks are welcome. So is the couch, the car, the kitchen at 11pm.
- Messy is fine. You don’t need to know what you want to say.
- Second person, human, specific.

**Don’t:**
- Boost productivity, optimize, hustle, grind, open-loop system
- Dump / Detect / Decide as the public architecture
- Fitness copy (km, calories, “you walked 4.2 km”)
- “You don’t have to walk” as a hero disclaimer (sounds like an apology)
- Make walking sound required (“the ritual,” weather line as a gate)
- Community / challenge counts until that product is live

---

## Browser / SEO (`lib/site.ts`)

**Title:** `Trailblaiz · The Journal You Walk With`

**Meta description:**  
`The journal you walk with. Talk it out, quiet the overthinking, and get clear on what actually deserves your attention.`

**Tagline (short):** Talk it out. Quiet the overthinking. Get clear on what matters.

**Keywords to add:** walking journal, talk it out, too much on your mind, patterns, next step  
**Keywords to demote:** get unstuck as the only door, overloaded operators, open loops

**App Store subtitle (30):** `The Journal You Walk With` (27)

---

## Header nav (suggested)

| Label | Href |
|--------|------|
| How it works | `#how` |
| On a walk | `#walk` |
| Founder | `#story` |
| Get the app | `#early-access` |

---

## 1. Hero

**Pill:** `Now on iOS` (keep as-is)

**Headline:**  
The Journal You Walk With.

**Subhead:**  
Talk it out. Quiet the overthinking. Get clear on what matters.

**Body:**  
Too much noise. Blind spots you can’t see from inside your own head. The same decision on loop.

Trailblaiz is an AI journal you talk to — on a walk, or wherever you are. Get what’s looping out, see what actually matters, and walk away with one next move.

**CTA:** App Store badge (not “Start Journaling” — there is no web journal). Alternate button line if you want warmer copy: `Get the app` / `Start talking`.

**Under the CTA (soft access, not a ritual mandate):**

Talk it out — on a walk, or wherever you are.

That’s the old site’s “too much on your mind / feeling stuck” energy, without Dump → Detect → Decide, and without making walking the price of admission.

**Retired (too mandatory):**  
Walking is the ritual. Your thoughts don’t wait for good weather.  
No walk required.

**Kill from hero:** Dump / Detect / Decide cards. The Building-of-Trailblaiz YouTube can move below the fold or to About.

---

## 2. Simple loop (`#how`)

**Headline:**  
Too much in your head? Talk it out.

**Sub:**  
Take it for a walk if you want. The kitchen table works too.

**Body:**  
You don’t need to know exactly what you want to say.  
Just start talking.

**Three beats (replace Dump / Detect / Decide):**

| Beat | Line |
|------|------|
| **Get it out** | Say what’s on your mind, exactly as it comes. |
| **Make sense of it** | Trailblaiz finds the themes, decisions, patterns, and things worth noticing. |
| **Figure out what’s next** | Turn a messy thought into clarity and a next step. |

This is the public architecture. Capture → Connect → Act and Dump → Detect → Decide both retire from the homepage.

**Check-in card (replace current):**

Eyebrow: `On your mind`  
Prompt: `“What’s taking up space — and what actually needs your attention?”`  
Tags: Talk it out · Worth noticing · Next step · Your call

---

## 3. AI magic (the smart part)

**Headline:**  
Your thoughts are messy. Trailblaiz isn’t bothered.

**Body:**  
You talk.  
Trailblaiz listens.

Then it helps you see:

- What keeps coming up
- What you’re avoiding
- What you’ve already decided
- What deserves your attention
- What you said you’d do
- What’s changing over time

This is the section that stops us sounding like “AI voice notes.” Every bullet is real in the app (patterns, Worth Noticing, trails/decisions, tasks, weekly/monthly).

**Pills (keep):** Not therapy · Not productivity · Not AI chat · Not a blank notebook

**Closing line (keep, it’s still the product):**  
Capture what you say. Remember who you are. Know your next move.

---

## 4. Walking (`#walk`)

**Headline:**  
Your best thinking might happen while you’re moving.

**Body:**  
Take Trailblaiz on a walk. Around the block. Through the park. On your commute. Wherever you have room to think.

Trailblaiz notices movement on its own. No Start Walk button.

**Stats (match the Walk screen — do not invent challenges):**

Eyebrow: Thinking, not fitness.

| Label | Example |
|-------|---------|
| Thoughts walked | 12 |
| Thinking time | 4h 18m |
| Steps | 18,420 |

Share line under the mock: *You gave your brain some room.*

**Do not use:** “Track the walks. Not the steps.” Steps are in the app and on the share card. Ownable story is:

You gave your brain some room.  
The steps came with it.

**Community (one line, optional, until the flag flips):**  
Later: challenge a friend across devices — journals stay private. Not on this page as a feature.

---

## 5. What is Trailblaiz? (`#what`)

**Eyebrow:** What is Trailblaiz?

**Headline:**  
The journal you walk with — for when there’s too much in your head.

**Body:**  
Work, family, a decision you can’t stop turning over, the thing you’ve been avoiding. You don’t need another system. You need somewhere to put it.

Talk or type. Walking is welcome; the couch is fine. Trailblaiz remembers you over months, names the pattern, and helps you see what actually needs your attention.

---

## 6. Acquisition hooks (ads, UGC, rotating homepage lines — not the H1)

Same thought. Different doors:

- Can’t stop thinking about it? Take it for a walk.
- Overthinking the decision again? Talk it out.
- Too much in your head? Give it somewhere to go.
- Same thought. Different day? Take it for a walk.
- Stuck on it since Tuesday? Take it for a walk.

UGC format to brief creators: *“Walk with me while I figure out ___.”*  
Trailblaiz is in the pocket, not the pitch.

---

## 7. Founder story (`#story`)

Keep Acie’s story. Soften the operator/productivity spine so it matches the new hero.

**Headline:**  
Built by someone who needed to get it out of his head.

**Suggested last graf:**  
I built Trailblaiz for the walk where it finally comes out — and for the night you can’t walk, and it still needs somewhere to go.

---

## 8. Early access / get the app

**Headline:**  
Walk it out. Get clear.

**Body:**  
Talk it out. Quiet the overthinking.

---

## 9. Footer

**Copyright line:** `© [year] Trailblaiz · The Journal You Walk With`

---

## Page order (recommended)

1. Hero + weather line  
2. Too much in your head / three beats  
3. AI magic list  
4. Walking + real stats mock  
5. What is Trailblaiz?  
6. FAQ (retune vs ChatGPT: dump vs prompt, memory, next step — drop “open loops” as the frame)  
7. Founder  
8. Get the app  

---

## Files map

| Copy lives in | File |
|---------------|------|
| Landing page | `app/page.tsx` |
| SEO / OG | `lib/site.ts` |
| Check-in card | `components/CheckInCard.tsx` |
| FAQ | `lib/faq-content.tsx` |
| This reference | `copy-draft.md` |

---

*Draft wired to `app/page.tsx`: Aug 2026 — Journal You Walk With.*
