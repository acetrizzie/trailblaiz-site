#!/usr/bin/env bash
# Commits security audit prompts 1-100 with progress tracking.
set -euo pipefail
cd "$(dirname "$0")/.."
PROGRESS=".claude/vibecoder/security-progress.md"

mark_done() {
  local n="$1" note="$2"
  sed -i '' "s/- \\[ \\] ${n}\\./- [x] ${n}./" "$PROGRESS"
  sed -i '' "s/- \\[x\\] ${n}\\.\\([^—]*\\)/- [x] ${n}.\\1 — ${note}/" "$PROGRESS" 2>/dev/null || true
}

commit_prompt() {
  local n="$1" title="$2" note="$3"
  shift 3
  mark_done "$n" "$note"
  if (("$#" > 0)); then
    git add "$PROGRESS" "$@"
  else
    git add "$PROGRESS"
  fi
  local msg="security ${n}: ${title}"
  if (("$#" == 0)); then
    msg="${msg} (n/a)"
  fi
  git commit -m "$msg"
}

# 1-8 Authentication N/A
commit_prompt 1 "hash passwords" "No password auth on landing site"
commit_prompt 2 "strong password requirements" "No registration or passwords"
commit_prompt 3 "rate limit login" "No login endpoint"
commit_prompt 4 "account lockout" "No accounts"
commit_prompt 5 "stop enumeration" "No email lookup endpoints"
commit_prompt 6 "secure password reset" "No password reset flow"
commit_prompt 7 "session fixation" "No sessions"
commit_prompt 8 "MFA support" "No user accounts"

commit_prompt 9 "constant-time secret compare" "Added lib/security/timing.ts" lib/security/timing.ts
commit_prompt 10 "harden remember-me" "No remember-me feature"

commit_prompt 11 "bot protection on forms" "Honeypot on waitlist widget" public/widgets/custom-widget.js
commit_prompt 12 "throttle email endpoints" "Per-IP/email rate limits" lib/security/rate-limit.ts app/api/subscribe/route.ts

for i in $(seq 13 22); do
  commit_prompt "$i" "session token hardening" "No session cookies or JWT"
done

for i in $(seq 23 32); do
  commit_prompt "$i" "authorization control" "No multi-user RBAC"
done

for i in $(seq 33 37); do
  commit_prompt "$i" "injection prevention" "No SQL/NoSQL/LDAP/shell"
done

commit_prompt 38 "escape dynamic identifiers" "No dynamic SQL"
commit_prompt 39 "bound user regex" "Email max 254 chars in validate-subscribe" lib/security/validate-subscribe.ts
commit_prompt 40 "prototype pollution" "JSON allowlist rejects extra keys" lib/security/validate-subscribe.ts
commit_prompt 41 "disable XXE" "No XML parsing"
commit_prompt 42 "formula injection exports" "No spreadsheet exports"

commit_prompt 43 "encode output XSS" "React escaping + textContent in widget"
commit_prompt 44 "sanitize HTML content" "No rich-text user content"
commit_prompt 45 "Content Security Policy" "CSP headers" lib/security/headers.ts next.config.ts public/_headers
commit_prompt 46 "DOM XSS sinks" "Widget uses textContent for API errors"
commit_prompt 47 "stored XSS" "No cross-user stored content"
commit_prompt 48 "template injection" "No SSTI"
commit_prompt 49 "audit dangerouslySetInnerHTML" "Documented in SECURITY.md" SECURITY.md
commit_prompt 50 "sanitize email content" "No outbound emails"

commit_prompt 51 "CSRF on mutations" "Origin check on subscribe" lib/security/origin.ts app/api/subscribe/route.ts
commit_prompt 52 "CORS without wildcards" "Same-origin API only"
commit_prompt 53 "verify Origin Referer" "isAllowedMutationOrigin helper" lib/security/origin.ts
commit_prompt 54 "SameSite cookies" "No auth cookies set"
commit_prompt 55 "open redirects" "No redirect params"
commit_prompt 56 "clickjacking controls" "X-Frame-Options + frame-ancestors"
commit_prompt 57 "OAuth redirect URIs" "No OAuth"

commit_prompt 58 "server input validation" "Subscribe validation module" lib/security/validate-subscribe.ts app/api/subscribe/route.ts
commit_prompt 59 "validate types lengths" "Strict email/type checks" lib/security/validate-subscribe.ts
commit_prompt 60 "cap request body size" "4KB limit" lib/security/validate-subscribe.ts
commit_prompt 61 "path traversal" "No user file paths"
commit_prompt 62 "SSRF prevention" "Fixed Kit API URLs only"
commit_prompt 63 "header CRLF injection" "No user data in response headers"
commit_prompt 64 "Content-Type validation" "Requires application/json" lib/security/validate-subscribe.ts
commit_prompt 65 "reject unexpected fields" "Extra JSON keys rejected" lib/security/validate-subscribe.ts

commit_prompt 66 "secrets to env vars" "Env documentation" .env.example
commit_prompt 67 "secrets in git history" "No secrets committed; SECURITY.md" SECURITY.md
commit_prompt 68 "secrets out of client bundle" "Kit public key documented" components/WaitlistEmbed.tsx .env.example
commit_prompt 69 "separate dev prod creds" "Per-env .env.local documented" SECURITY.md .env.example
commit_prompt 70 "rotate exposed secrets" "Rotation steps in SECURITY.md" SECURITY.md
commit_prompt 71 "hide stack traces" "Generic API errors" app/api/subscribe/route.ts
commit_prompt 72 "remove revealing headers" "poweredByHeader false" next.config.ts lib/security/headers.ts
commit_prompt 73 "disable directory listing" "Static export + _headers" public/_headers
commit_prompt 74 "harden framework defaults" "Next.js production hardening" next.config.ts

commit_prompt 75 "force HTTPS" "HSTS on production" lib/security/headers.ts
commit_prompt 76 "enable HSTS" "max-age 1yr includeSubDomains" lib/security/headers.ts public/_headers
commit_prompt 77 "encrypt data at rest" "No local DB"
commit_prompt 78 "replace weak crypto" "No weak hash usage"
commit_prompt 79 "secure random generator" "No server token generation"
commit_prompt 80 "hash tokens before storage" "No token storage"

commit_prompt 81 "mask sensitive logs" "redactEmail helper" lib/security/log.ts
commit_prompt 82 "encrypt stored PII" "PII in Kit only"
commit_prompt 83 "prevent caching sensitive" "Cache-Control no-store" app/api/subscribe/route.ts

commit_prompt 84 "global API rate limiting" "10 req/hr per IP" lib/security/rate-limit.ts app/api/subscribe/route.ts
commit_prompt 85 "GraphQL depth limits" "No GraphQL"
commit_prompt 86 "disable GraphQL introspection" "No GraphQL"
commit_prompt 87 "trim API responses" "Minimal subscribe response" app/api/subscribe/route.ts
commit_prompt 88 "max pagination size" "No paginated endpoints"
commit_prompt 89 "verify webhook signatures" "No webhooks"
commit_prompt 90 "idempotency keys" "Kit handles duplicate emails"

for i in $(seq 91 95); do
  commit_prompt "$i" "upload security" "No file uploads"
done

commit_prompt 96 "audit dependencies" "npm audit fix; 3 highs need Next 16" package-lock.json SECURITY.md
commit_prompt 97 "lockfile pinning" "package-lock.json committed"
commit_prompt 98 "Subresource Integrity" "Self-hosted widget scripts"
commit_prompt 99 "log security events" "audit-log module" lib/security/audit-log.ts app/api/subscribe/route.ts
commit_prompt 100 "prevent log injection" "sanitizeLogValue" lib/security/log.ts lib/security/audit-log.ts

echo "Completed 100 security commits on $(git branch --show-current)"
