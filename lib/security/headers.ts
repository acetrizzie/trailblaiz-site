const isProd = process.env.NODE_ENV === "production";

/** Shared security headers for Next.js (static + server builds). */
export const securityHeaders: { key: string; value: string }[] = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  ...(isProd
    ? [
        {
          key: "Strict-Transport-Security",
          value: "max-age=31536000; includeSubDomains",
        },
      ]
    : []),
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' https://us.i.posthog.com https://us-assets.i.posthog.com https://trailblaiz.kit.com https://app.kit.com",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: https:",
      "font-src 'self' data:",
      "connect-src 'self' https://us.i.posthog.com https://us-assets.i.posthog.com https://api.kit.com https://app.kit.com https://api.convertkit.com",
      "frame-src 'self' https://www.youtube-nocookie.com https://www.youtube.com; frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self' https://app.kit.com https://api.convertkit.com",
    ].join("; "),
  },
];
