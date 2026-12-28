import type { NextConfig } from "next";
import path from "path";

import { securityHeaders } from "./lib/security/headers";

const isStaticExport = process.env.BUILD_STATIC !== "false";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  // Static `out/` for FTP when BUILD_STATIC is not "false". Set BUILD_STATIC=false for Vercel/Node (enables /api/subscribe).
  ...(isStaticExport
    ? { output: "export" as const, trailingSlash: true }
    : {}),
  images: { unoptimized: true },
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
  // Ignored for `output: "export"`; used when BUILD_STATIC=false (Vercel/Node).
  ...(!isStaticExport
    ? {
        async redirects() {
          return [
            {
              source: "/privacy",
              destination: "https://api.trailblaiz.me/privacy",
              statusCode: 301,
            },
            {
              source: "/privacy/",
              destination: "https://api.trailblaiz.me/privacy",
              statusCode: 301,
            },
            {
              source: "/terms",
              destination: "https://api.trailblaiz.me/terms",
              statusCode: 301,
            },
            {
              source: "/terms/",
              destination: "https://api.trailblaiz.me/terms",
              statusCode: 301,
            },
          ];
        },
      }
    : {}),
};

export default nextConfig;
