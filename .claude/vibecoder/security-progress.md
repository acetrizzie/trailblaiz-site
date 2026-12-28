# Security audit progress (Trailblaiz landing page)

- [x] 1. Hash passwords with a modern algorithm — No password auth on landing site
- [x] 2. Enforce strong password requirements — No registration or passwords
- [x] 3. Rate limit login attempts — No login endpoint
- [x] 4. Lock accounts after repeated failures — No accounts
- [x] 5. Stop username and email enumeration — No email lookup endpoints
- [x] 6. Secure the password reset flow — No password reset flow
- [x] 7. Regenerate sessions to block fixation — No sessions
- [x] 8. Add multi-factor authentication support — No user accounts
- [x] 9. Compare credentials in constant time
- [x] 10. Harden the remember-me feature — No remember-me feature
- [x] 11. Add bot protection to forms — Honeypot on waitlist widget
- [x] 12. Throttle password reset and verification emails
- [x] 13. Set secure session cookie flags — No session cookies or JWT
- [x] 14. Add idle and absolute session timeouts — No session cookies or JWT
- [x] 15. Fully invalidate sessions on logout — No session cookies or JWT
- [x] 16. Validate every JWT claim properly — No session cookies or JWT
- [x] 17. Block JWT algorithm confusion attacks — No session cookies or JWT
- [x] 18. Strengthen and rotate signing secrets — No session cookies or JWT
- [x] 19. Store auth tokens safely client-side — No session cookies or JWT
- [x] 20. Issue short-lived access tokens — No session cookies or JWT
- [x] 21. Rotate refresh tokens on use — No session cookies or JWT
- [x] 22. Build a token revocation mechanism — No session cookies or JWT
- [x] 23. Enforce authorization on the server — No multi-user RBAC
- [x] 24. Fix insecure direct object references — No multi-user RBAC
- [x] 25. Implement role-based access control — No multi-user RBAC
- [x] 26. Apply a default-deny access policy — No multi-user RBAC
- [x] 27. Lock down all admin routes — No multi-user RBAC
- [x] 28. Close privilege escalation paths — No multi-user RBAC
- [x] 29. Isolate data between tenants — No multi-user RBAC
- [x] 30. Add function-level permission checks — No multi-user RBAC
- [x] 31. Block mass assignment of fields — No multi-user RBAC
- [x] 32. Re-verify access on each request — No multi-user RBAC
- [x] 33. Use parameterized database queries
- [x] 34. Prevent NoSQL query injection
- [x] 35. Block operating system command injection
- [x] 36. Close ORM-level injection vectors
- [x] 37. Sanitize inputs used in LDAP
- [x] 38. Escape identifiers in dynamic queries — No dynamic SQL
- [x] 39. Validate and bound user regex — Email max 254 chars in validate-subscribe
- [x] 40. Prevent prototype pollution in objects — JSON allowlist rejects extra keys
- [x] 41. Disable XML external entity parsing — No XML parsing
- [x] 42. Prevent formula injection in exports — No spreadsheet exports
- [x] 43. Encode output to stop XSS — React escaping + textContent in widget
- [x] 44. Sanitize user-submitted HTML content — No rich-text user content
- [x] 45. Add a Content Security Policy — CSP headers
- [x] 46. Eliminate DOM-based XSS sinks — Widget uses textContent for API errors
- [x] 47. Prevent stored XSS in content — No cross-user stored content
- [x] 48. Block server-side template injection — No SSTI
- [x] 49. Audit unsafe HTML render bypasses — Documented in SECURITY.md
- [x] 50. Sanitize content rendered into emails — No outbound emails
- [x] 51. Add CSRF protection to mutations — Origin check on subscribe
- [x] 52. Configure CORS without dangerous wildcards — Same-origin API only
- [x] 53. Verify Origin and Referer headers — isAllowedMutationOrigin helper
- [x] 54. Set the SameSite cookie attribute — No auth cookies set
- [x] 55. Block open redirect vulnerabilities — No redirect params
- [x] 56. Prevent clickjacking with frame controls — X-Frame-Options + frame-ancestors
- [x] 57. Validate OAuth redirect URIs strictly — No OAuth
- [x] 58. Validate input on the server — Subscribe validation module
- [x] 59. Validate types, lengths, and formats
- [x] 60. Cap request body and payload size — 4KB limit
- [x] 61. Block path traversal in file access — No user file paths
- [x] 62. Prevent server-side request forgery — Fixed Kit API URLs only
- [x] 63. Stop HTTP header and CRLF injection — No user data in response headers
- [x] 64. Enforce strict Content-Type validation
- [x] 65. Reject malformed and unexpected fields — Extra JSON keys rejected
- [x] 66. Move hardcoded secrets to environment variables — Env documentation
- [x] 67. Remove committed secrets from git history — No secrets committed; SECURITY.md
- [x] 68. Keep secrets out of client bundles — Kit public key documented
- [x] 69. Separate development and production credentials — Per-env .env.local documented
- [x] 70. Rotate any exposed or leaked secrets — Rotation steps in SECURITY.md
- [x] 71. Hide stack traces in production — Generic API errors
- [x] 72. Remove revealing server response headers — poweredByHeader false
- [x] 73. Disable directory listing and indexes — Static export + _headers
- [x] 74. Harden insecure default framework settings — Next.js production hardening
- [x] 75. Force HTTPS across the application — HSTS on production
- [x] 76. Enable HSTS to enforce TLS — max-age 1yr includeSubDomains
- [x] 77. Encrypt sensitive data at rest — No local DB
- [x] 78. Replace weak cryptographic algorithms — No weak hash usage
- [x] 79. Use a cryptographically secure random generator — No server token generation
- [x] 80. Hash security tokens before storage — No token storage
- [x] 81. Mask sensitive values in logs — redactEmail helper
- [x] 82. Encrypt stored personal identifiable information — PII in Kit only
- [x] 83. Prevent caching of sensitive pages — Cache-Control no-store
- [x] 84. Add global API rate limiting
- [x] 85. Limit GraphQL query depth and cost — No GraphQL
- [x] 86. Disable GraphQL introspection in production — No GraphQL
- [x] 87. Trim over-exposed fields in responses — Minimal subscribe response
- [x] 88. Enforce maximum pagination page sizes — No paginated endpoints
- [x] 89. Verify signatures on incoming webhooks — No webhooks
- [x] 90. Add idempotency keys to mutations — Kit handles duplicate emails
- [x] 91. Validate upload types by content — No file uploads
- [x] 92. Enforce a maximum upload size — No file uploads
- [x] 93. Store uploads outside the webroot — No file uploads
- [x] 94. Randomize and sanitize stored filenames — No file uploads
- [x] 95. Serve user files without execution — No file uploads
- [x] 96. Audit dependencies for known vulnerabilities — npm audit fix; 3 highs need Next 16
- [x] 97. Lock dependency versions with a lockfile — package-lock.json committed
- [x] 98. Add Subresource Integrity to scripts — Self-hosted widget scripts
- [x] 99. Log security events for monitoring — audit-log module
- [x] 100. Prevent log injection and forgery — sanitizeLogValue

## Beyond the 100-point audit (mobile app + compliance)

These items from security/compliance review are **not** covered by the landing-page checklist:

| Item | Owner | Status |
|---|---|---|
| IDOR audit on all `/api/*` routes | Railway `server/index.js` | Manual audit needed |
| Per-user rate limits on AI endpoints | Server | Partial (global rateLimit exists) |
| API secret rotation (leaked in git history) | Ops | See GAPS.md #5 |
| AI consent at onboarding | Mobile app | Done — checkbox on profile step |
| AI-generated labels on insights/Ask | Mobile app | Done |
| Privacy + terms on marketing site | Landing `/privacy`, `/terms` | Done |
| Cookie consent for PostHog | Landing | Done |
| AI generation audit log (input → output) | Server | **In progress** — `ai_generation_log` (hashes + sizes + path/user; no journal plaintext). Deploy migrate `029` + Railway. |
| Cloudflare in front of Railway | Ops | **Done** — `trailblaiz.me` + `api.trailblaiz.me` proxied; EAS `API_BASE_URL` set; bare Railway URL still a bypass |
