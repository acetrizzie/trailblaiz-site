import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.name,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#07060a",
    theme_color: "#07060a",
    icons: [
      {
        src: "/trailblaiz-logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
