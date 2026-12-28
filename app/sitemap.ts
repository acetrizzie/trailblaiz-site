import type { MetadataRoute } from "next";

import { getAllPosts } from "@/lib/blog";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const posts = getAllPosts();
  const latestPost = posts
    .map((post) => post.updatedAt)
    .sort()
    .at(-1);

  return [
    { url: `${base}/`, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${base}/faq/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/support/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.4 },
    {
      url: `${base}/accessibility/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${base}/blog/`,
      lastModified: latestPost ? new Date(`${latestPost}T12:00:00Z`) : new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${base}/author/acie-tran/`,
      lastModified: latestPost ? new Date(`${latestPost}T12:00:00Z`) : new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    ...posts.map((post) => ({
      url: `${base}/blog/${post.slug}/`,
      lastModified: new Date(`${post.updatedAt}T12:00:00Z`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
