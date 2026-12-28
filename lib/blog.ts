import fs from "node:fs";
import path from "node:path";

export type Takeaway = {
  title: string;
  body: string;
};

export type BlogVideo = {
  src?: string;
  poster?: string;
  youtubeId?: string;
  caption?: string;
  transcript?: string;
};

export type MidCta = {
  eyebrow?: string;
  headline: string;
  body: string;
  buttonLabel?: string;
};

export type BlogPost = {
  title: string;
  metaTitle: string;
  slug: string;
  description: string;
  publishedAt: string;
  updatedAt: string;
  pillar: string;
  readingTime: string;
  primaryKeyword: string;
  relatedSlugs: string[];
  takeaways: Takeaway[];
  video?: BlogVideo;
  midCta?: MidCta;
  coverImage?: string;
  coverAlt?: string;
  ogImage?: string;
  body: string;
};

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

type FrontValue = string | string[] | Takeaway[] | BlogVideo | MidCta;

function stripQuotes(value: string): string {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

function parseFrontmatter(raw: string): { data: Record<string, FrontValue>; body: string } {
  const normalized = raw.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  if (!normalized.startsWith("---\n")) {
    throw new Error("Blog post is missing frontmatter.");
  }
  const end = normalized.indexOf("\n---\n", 4);
  if (end === -1) {
    throw new Error("Blog post frontmatter is not closed.");
  }
  const yaml = normalized.slice(4, end);
  const body = normalized.slice(end + 5).trim();
  const data: Record<string, FrontValue> = {};
  const lines = yaml.split("\n");

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim() || line.trim().startsWith("#")) {
      i += 1;
      continue;
    }
    const match = line.match(/^([A-Za-z][A-Za-z0-9]*):\s*(.*)$/);
    if (!match) {
      throw new Error(`Unsupported frontmatter line: ${line}`);
    }
    const key = match[1];
    const rest = match[2];
    if (rest !== "") {
      data[key] = stripQuotes(rest);
      i += 1;
      continue;
    }

    const items: string[] = [];
    const objects: Record<string, string>[] = [];
    let current: Record<string, string> | null = null;
    let mode: "list" | "map" | null = null;
    i += 1;
    while (i < lines.length) {
      const next = lines[i];
      if (!next.trim()) {
        i += 1;
        continue;
      }
      if (!/^\s/.test(next)) break;

      const listItem = next.match(/^\s*-\s+(.*)$/);
      if (listItem) {
        const item = listItem[1];
        const objField = item.match(/^([A-Za-z][A-Za-z0-9]*):\s*(.*)$/);
        if (objField) {
          mode = "map";
          current = { [objField[1]]: stripQuotes(objField[2]) };
          objects.push(current);
        } else {
          mode = "list";
          items.push(stripQuotes(item));
        }
        i += 1;
        continue;
      }

      const nested = next.match(/^\s+([A-Za-z][A-Za-z0-9]*):\s*(.*)$/);
      if (nested && current && mode === "map") {
        current[nested[1]] = stripQuotes(nested[2]);
        i += 1;
        continue;
      }
      if (nested && mode !== "list") {
        mode = "map";
        if (!current) {
          current = {};
          objects.push(current);
        }
        current[nested[1]] = stripQuotes(nested[2]);
        i += 1;
        continue;
      }
      throw new Error(`Unsupported nested frontmatter line: ${next}`);
    }

    if (mode === "list") {
      data[key] = items;
    } else if (key === "midCta") {
      const mid = objects[0] ?? {};
      data[key] = {
        eyebrow: mid.eyebrow,
        headline: mid.headline ?? "",
        body: mid.body ?? "",
        buttonLabel: mid.buttonLabel,
      };
    } else if (key === "video") {
      const video = objects[0] ?? {};
      data[key] = {
        src: video.src,
        poster: video.poster,
        youtubeId: video.youtubeId,
        caption: video.caption,
        transcript: video.transcript,
      };
    } else {
      data[key] = objects.map((obj) => ({
        title: obj.title ?? "",
        body: obj.body ?? "",
      }));
    }
  }

  return { data, body };
}

function asString(value: FrontValue | undefined, field: string, file: string): string {
  if (typeof value !== "string" || !value.trim()) {
    throw new Error(`${file} is missing ${field}.`);
  }
  return value;
}

function asStringList(value: FrontValue | undefined): string[] {
  if (!value) return [];
  if (Array.isArray(value) && value.every((item) => typeof item === "string")) {
    return value as string[];
  }
  return [];
}

function asTakeaways(value: FrontValue | undefined): Takeaway[] {
  if (!Array.isArray(value)) return [];
  return value.filter(
    (item): item is Takeaway =>
      typeof item === "object" && item !== null && "title" in item && "body" in item,
  );
}

function asVideo(value: FrontValue | undefined): BlogVideo | undefined {
  if (!value || typeof value !== "object" || Array.isArray(value)) return undefined;
  const video = value as BlogVideo;
  if (!video.src && !video.youtubeId) return undefined;
  return video;
}

function asMidCta(value: FrontValue | undefined): MidCta | undefined {
  if (!value || typeof value !== "object" || Array.isArray(value)) return undefined;
  const mid = value as MidCta;
  if (!mid.headline || !mid.body) return undefined;
  return mid;
}

function asOptionalString(value: FrontValue | undefined): string | undefined {
  if (typeof value !== "string" || !value.trim()) return undefined;
  return value.trim();
}

function loadFile(file: string): BlogPost {
  const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf8");
  const { data, body } = parseFrontmatter(raw);
  const title = asString(data.title, "title", file);
  const slug = asString(data.slug, "slug", file);
  return {
    title,
    metaTitle: typeof data.metaTitle === "string" && data.metaTitle.trim() ? data.metaTitle : title,
    slug,
    description: asString(data.description, "description", file),
    publishedAt: asString(data.publishedAt, "publishedAt", file),
    updatedAt:
      typeof data.updatedAt === "string" && data.updatedAt.trim()
        ? data.updatedAt
        : asString(data.publishedAt, "publishedAt", file),
    pillar: asString(data.pillar, "pillar", file),
    readingTime: asString(data.readingTime, "readingTime", file),
    primaryKeyword: asString(data.primaryKeyword, "primaryKeyword", file),
    relatedSlugs: asStringList(data.relatedSlugs),
    takeaways: asTakeaways(data.takeaways),
    video: asVideo(data.video),
    midCta: asMidCta(data.midCta),
    coverImage: asOptionalString(data.coverImage),
    coverAlt: asOptionalString(data.coverAlt),
    ogImage: asOptionalString(data.ogImage),
    body,
  };
}

export function getAllPosts(): BlogPost[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith(".md"))
    .map(loadFile)
    .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : a.publishedAt > b.publishedAt ? -1 : a.title.localeCompare(b.title)));
}

export function getPost(slug: string): BlogPost | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}

export function getRelatedPosts(post: BlogPost): BlogPost[] {
  const all = getAllPosts();
  const related = post.relatedSlugs
    .map((slug) => all.find((item) => item.slug === slug))
    .filter((item): item is BlogPost => Boolean(item));
  if (related.length > 0) return related;
  return all.filter((item) => item.slug !== post.slug).slice(0, 3);
}

export function formatPostDate(iso: string): string {
  const date = new Date(`${iso}T12:00:00Z`);
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
