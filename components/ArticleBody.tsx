import Link from "next/link";
import type { ReactNode } from "react";

import { MidArticleCta } from "@/components/ArticleCta";
import { SocialVideoBlock } from "@/components/SocialVideoBlock";
import type { BlogPost, Takeaway } from "@/lib/blog";

type Block =
  | { type: "h2" | "h3" | "p" | "quote"; text: string }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "callout"; title: string; lines: string[] }
  | { type: "takeaways" }
  | { type: "midcta" }
  | { type: "video" };

function parseBlocks(markdown: string): Block[] {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const blocks: Block[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();
    if (!trimmed) {
      i += 1;
      continue;
    }
    if (trimmed === "{{takeaways}}") {
      blocks.push({ type: "takeaways" });
      i += 1;
      continue;
    }
    if (trimmed === "{{midcta}}") {
      blocks.push({ type: "midcta" });
      i += 1;
      continue;
    }
    if (trimmed === "{{video}}") {
      blocks.push({ type: "video" });
      i += 1;
      continue;
    }
    if (trimmed.startsWith(":::callout")) {
      const title = trimmed.replace(/^:::callout\s*/, "").trim();
      const calloutLines: string[] = [];
      i += 1;
      while (i < lines.length && lines[i].trim() !== ":::") {
        if (lines[i].trim()) calloutLines.push(lines[i].trim());
        i += 1;
      }
      if (i < lines.length) i += 1;
      blocks.push({ type: "callout", title, lines: calloutLines });
      continue;
    }
    if (trimmed.startsWith("### ")) {
      blocks.push({ type: "h3", text: trimmed.slice(4).trim() });
      i += 1;
      continue;
    }
    if (trimmed.startsWith("## ")) {
      blocks.push({ type: "h2", text: trimmed.slice(3).trim() });
      i += 1;
      continue;
    }
    if (trimmed.startsWith("> ")) {
      const quote: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("> ")) {
        quote.push(lines[i].trim().slice(2).trim());
        i += 1;
      }
      blocks.push({ type: "quote", text: quote.join(" ") });
      continue;
    }
    if (/^[-*]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ""));
        i += 1;
      }
      blocks.push({ type: "ul", items });
      continue;
    }
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i += 1;
      }
      blocks.push({ type: "ol", items });
      continue;
    }

    const para: string[] = [trimmed];
    i += 1;
    while (i < lines.length) {
      const next = lines[i].trim();
      if (
        !next ||
        next.startsWith("## ") ||
        next.startsWith("### ") ||
        next.startsWith("> ") ||
        next.startsWith(":::callout") ||
        next === "{{takeaways}}" ||
        next === "{{midcta}}" ||
        next === "{{video}}" ||
        /^[-*]\s+/.test(next) ||
        /^\d+\.\s+/.test(next)
      ) {
        break;
      }
      para.push(next);
      i += 1;
    }
    blocks.push({ type: "p", text: para.join(" ") });
  }

  return blocks;
}

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let index = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) {
      nodes.push(text.slice(last, match.index));
    }
    const token = match[0];
    const key = `${keyPrefix}-${index}`;
    index += 1;
    if (token.startsWith("**")) {
      nodes.push(
        <strong key={key} className="font-semibold text-primary">
          {token.slice(2, -2)}
        </strong>,
      );
    } else if (token.startsWith("*")) {
      nodes.push(<em key={key}>{token.slice(1, -1)}</em>);
    } else {
      const link = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (link) {
        const href = link[2];
        const label = link[1];
        const external = href.startsWith("http://") || href.startsWith("https://");
        const className = "text-link underline underline-offset-2 hover:text-accent";
        if (external) {
          nodes.push(
            <a key={key} href={href} className={className} target="_blank" rel="noopener noreferrer">
              {label}
            </a>,
          );
        } else {
          nodes.push(
            <Link key={key} href={href} className={className}>
              {label}
            </Link>,
          );
        }
      } else {
        nodes.push(token);
      }
    }
    last = match.index + token.length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

export function TakeawayCards({ items }: { items: Takeaway[] }) {
  if (items.length === 0) return null;
  return (
    <section aria-labelledby="takeaways-heading" className="my-10">
      <h2 id="takeaways-heading" className="text-balance text-2xl font-semibold tracking-tight text-primary">
        Four things to keep
      </h2>
      <ol className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {items.map((item, index) => (
          <li
            key={item.title}
            className="rounded-tb-card border border-border bg-surface px-4 py-4 shadow-tb-inset"
          >
            <p className="type-caption text-accent-soft/90">0{index + 1}</p>
            <p className="mt-2 text-base font-semibold text-primary">{item.title}</p>
            <p className="mt-2 text-sm leading-relaxed text-secondary">{item.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function ArticleBody({ post }: { post: BlogPost }) {
  const parsed = parseBlocks(post.body);
  // Place the mid-article CTA at an explicit {{midcta}} marker, otherwise right after {{takeaways}}.
  const blocks: Block[] = [];
  const hasMarker = parsed.some((block) => block.type === "midcta");
  for (const block of parsed) {
    blocks.push(block);
    if (!hasMarker && block.type === "takeaways" && post.midCta) {
      blocks.push({ type: "midcta" });
    }
  }
  const firstMidCta = blocks.findIndex((block) => block.type === "midcta");
  return (
    <div className="article-prose">
      {blocks.map((block, index) => {
        const key = `block-${index}`;
        if (block.type === "h2") {
          return (
            <h2
              key={key}
              className="mt-12 text-balance text-2xl font-semibold leading-snug tracking-tight text-primary sm:text-[1.75rem]"
            >
              {renderInline(block.text, key)}
            </h2>
          );
        }
        if (block.type === "h3") {
          return (
            <h3 key={key} className="mt-8 text-xl font-semibold leading-snug text-primary">
              {renderInline(block.text, key)}
            </h3>
          );
        }
        if (block.type === "p") {
          return (
            <p key={key} className="mt-5 text-pretty text-base leading-relaxed text-secondary sm:text-lg sm:leading-relaxed">
              {renderInline(block.text, key)}
            </p>
          );
        }
        if (block.type === "quote") {
          return (
            <blockquote
              key={key}
              className="mt-6 border-l-2 border-accent/70 pl-4 text-pretty text-base leading-relaxed text-primary sm:text-lg"
            >
              {renderInline(block.text, key)}
            </blockquote>
          );
        }
        if (block.type === "ul") {
          return (
            <ul key={key} className="mt-5 list-disc space-y-2 pl-5 text-base leading-relaxed text-secondary sm:text-lg">
              {block.items.map((item, itemIndex) => (
                <li key={`${key}-${itemIndex}`}>{renderInline(item, `${key}-${itemIndex}`)}</li>
              ))}
            </ul>
          );
        }
        if (block.type === "ol") {
          return (
            <ol key={key} className="mt-5 list-decimal space-y-2 pl-5 text-base leading-relaxed text-secondary sm:text-lg">
              {block.items.map((item, itemIndex) => (
                <li key={`${key}-${itemIndex}`}>{renderInline(item, `${key}-${itemIndex}`)}</li>
              ))}
            </ol>
          );
        }
        if (block.type === "callout") {
          return (
            <aside
              key={key}
              className="mt-8 rounded-tb-card border border-border bg-surface px-4 py-4 shadow-tb-inset sm:px-5"
            >
              {block.title ? <p className="text-base font-semibold text-primary">{block.title}</p> : null}
              {block.lines.map((line, lineIndex) => (
                <p
                  key={`${key}-${lineIndex}`}
                  className="mt-2 text-sm leading-relaxed text-secondary sm:text-base"
                >
                  {renderInline(line, `${key}-${lineIndex}`)}
                </p>
              ))}
            </aside>
          );
        }
        if (block.type === "takeaways") {
          return <TakeawayCards key={key} items={post.takeaways} />;
        }
        if (block.type === "midcta") {
          if (!post.midCta || index !== firstMidCta) return null;
          return <MidArticleCta key={key} articleSlug={post.slug} midCta={post.midCta} />;
        }
        if (block.type === "video" && post.video) {
          return <SocialVideoBlock key={key} video={post.video} />;
        }
        return null;
      })}
    </div>
  );
}
