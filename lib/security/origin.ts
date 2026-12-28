const DEFAULT_ALLOWED_ORIGINS = [
  "https://trailblaiz.me",
  "https://www.trailblaiz.me",
  "https://trailblaiz.com",
  "https://www.trailblaiz.com",
];

function parseAllowedOrigins(): string[] {
  const fromEnv = process.env.ALLOWED_ORIGINS?.split(",")
    .map((o) => o.trim())
    .filter(Boolean);
  if (fromEnv?.length) return fromEnv;
  const site = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (site && !DEFAULT_ALLOWED_ORIGINS.includes(site)) {
    return [...DEFAULT_ALLOWED_ORIGINS, site];
  }
  return DEFAULT_ALLOWED_ORIGINS;
}

/** Validates Origin/Referer for state-changing API requests. */
export function isAllowedMutationOrigin(request: Request): boolean {
  if (process.env.NODE_ENV === "development") return true;

  const allowed = parseAllowedOrigins();
  const origin = request.headers.get("origin");
  if (origin) return allowed.includes(origin);

  const referer = request.headers.get("referer");
  if (!referer) return false;

  try {
    const refOrigin = new URL(referer).origin;
    return allowed.includes(refOrigin);
  } catch {
    return false;
  }
}
