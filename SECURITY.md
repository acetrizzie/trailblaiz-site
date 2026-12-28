# Security notes (Trailblaiz landing page)

This Next.js marketing site has **no user accounts, passwords, sessions, or database**. Auth-related audit items (prompts 1–22) are N/A here; the mobile app handles authentication separately.

## Secrets

| Variable | Where | Notes |
|---|---|---|
| `KIT_API_KEY` | Server only (`.env.local`, Vercel) | Kit v4 API — **never** prefix with `NEXT_PUBLIC_` |
| `NEXT_PUBLIC_KIT_API_KEY` | Browser (optional) | Kit v3 **public** form key only — not a server secret |
| `NEXT_PUBLIC_POSTHOG_KEY` | Browser | PostHog project key (public by design) |

`.env.local` is gitignored. If a secret was ever committed, rotate it in Kit/PostHog and consider `git filter-repo` (nothing found in this repo’s history for `.env.local`).

## Static export vs server

`npm run build` (default) exports static HTML to `out/`. Security headers in `next.config.ts` apply to **`npm run build:server`** / Vercel Node builds only. For FTP/static hosting, configure equivalent headers at the CDN (Cloudflare, Netlify `_headers`, etc.).

## dangerouslySetInnerHTML

- `app/layout.tsx` — static referral capture script (no user input in HTML).
- `components/JsonLd.tsx` — `JSON.stringify` of static site config (safe).

## Waitlist widget

`public/widgets/custom-widget.js` uses `textContent` for all dynamic UI (API error messages cannot inject HTML). Honeypot field `website` blocks naive bots on `/api/subscribe`.

## Rotate after exposure

1. **Kit**: Regenerate API key in Kit dashboard → update `KIT_API_KEY`.
2. **PostHog**: Project Settings → Regenerate project API key → update EAS/Vercel env.

## Compliance (landing site)

| Item | Status |
|---|---|
| Privacy policy | Done — 301 to https://api.trailblaiz.me/privacy |
| Terms of service | Done — 301 to https://api.trailblaiz.me/terms |
| Cookie/analytics consent (PostHog) | Done — gated until Accept |
| Auth / IDOR / AI rate limits | **Mobile app + Railway server** — not in scope for this 100-point audit |
| Cloudflare / WAF | **Live** for `trailblaiz.me` and `api.trailblaiz.me` (see parent `DDOS_RESPONSE_PLAN.md`) |

The 100-point checklist covers this static/marketing site only. The React Native app needs a separate audit for IDOR on all `/api/*` routes, per-user AI rate limits, API secret rotation, and AI generation audit logs (`api_cost_log` is cost-only; `ai_generation_log` adds per-request receipts without storing journal text).
