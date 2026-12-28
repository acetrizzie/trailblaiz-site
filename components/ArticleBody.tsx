import Link from "next/link";
import type { ReactNode } from "react";

import { MidArticleCta } from "@/components/ArticleCta";
import { SocialVideoBlock } from "@/components/SocialVideoBlock";
import type { BlogPost, Takeaway } from "@/lib/blog";

type Block =
  | { type: "h2" | "h3" | "p" | "quote"; text: string }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "callout"; title: string; lines: string[] }
  | { type: "photo"; src: string; alt: string; caption?: string }
  | { type: "takeaways" }
  | { type: "midcta" }
  | { type: "video" };

const PHOTO_TOKEN = /^\{\{photo:([^|}]+)\|([^|}]+)(?:\|([^}]*))?\}\}$/;
const MD_IMAGE = /^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)$/;

function parsePhoto(trimmed: string): Block | null {
  const token = trimmed.match(PHOTO_TOKEN);
  if (token) {
    const caption = token[3]?.trim();
    return { type: "photo", src: token[1].trim(), alt: token[2].trim(), caption: caption || undefined };
  }
  const image = trimmed.match(MD_IMAGE);
  if (image) {
    const caption = image[3]?.trim();
    return { type: "photo", src: image[2].trim(), alt: image[1].trim(), caption: caption || undefined };
  }
  return null;
}

function isBlockStart(next: string): boolean {
  return (
    !next ||
    next.startsWith("## ") ||
    next.startsWith("### ") ||
    next.startsWith("> ") ||
    next.startsWith(":::callout") ||
    next === "{{takeaways}}" ||
    next === "{{midcta}}" ||
    next === "{{video}}" ||
    next.startsWith("{{photo:") ||
    next.startsWith("![") ||
    /^[-*]\s+/.test(next) ||
    /^\d+\.\s+/.test(next)
  );
}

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
    const photo = parsePhoto(trimmed);
    if (photo) {
      blocks.push(photo);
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
      if (isBlockStart(next)) {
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

function PhotoFigure({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  return (
    <figure className="mt-10">
      <div className="aspect-[16/9] w-full overflow-hidden rounded-tb-2xl border border-border bg-surface shadow-tb-card">
        <img
          src={src}
          alt={alt}
          width={1400}
          height={788}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>
      {caption ? (
        <figcaption className="mt-3 text-center text-sm leading-relaxed text-muted">{caption}</figcaption>
      ) : null}
    </figure>
  );
}

function BulletList({ items, keyPrefix }: { items: string[]; keyPrefix: string }) {
  return (
    <ul className="mt-6 space-y-2">
      {items.map((item, itemIndex) => (
        <li
          key={`${keyPrefix}-${itemIndex}`}
          className="flex gap-3 rounded-tb-card border border-border bg-surface px-4 py-3 text-base leading-relaxed text-secondary shadow-tb-inset sm:text-lg"
        >
          <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
          <span>{renderInline(item, `${keyPrefix}-${itemIndex}`)}</span>
        </li>
      ))}
    </ul>
  );
}

function StepList({ items, keyPrefix }: { items: string[]; keyPrefix: string }) {
  return (
    <ol className="mt-6 space-y-2">
      {items.map((item, itemIndex) => (
        <li
          key={`${keyPrefix}-${itemIndex}`}
          className="flex gap-4 rounded-tb-card border border-border bg-surface px-4 py-3.5 text-base leading-relaxed text-secondary shadow-tb-inset sm:text-lg"
        >
          <span
            aria-hidden="true"
            className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-accent/40 bg-accent/10 text-sm font-semibold text-accent-soft"
          >
            {itemIndex + 1}
          </span>
          <span className="pt-0.5">{renderInline(item, `${keyPrefix}-${itemIndex}`)}</span>
        </li>
      ))}
    </ol>
  );
}

function PromptGroup({ title, items, keyPrefix }: { title: string; items: string[]; keyPrefix: string }) {
  return (
    <section className="mt-8 overflow-hidden rounded-tb-2xl border border-border bg-surface shadow-tb-card">
      <h3 className="border-b border-border-subtle bg-surface-raised px-4 py-4 text-balance text-xl font-semibold leading-snug text-primary sm:px-6">
        {renderInline(title, `${keyPrefix}-title`)}
      </h3>
      <ul className="divide-y divide-border-subtle">
        {items.map((item, itemIndex) => (
          <li
            key={`${keyPrefix}-${itemIndex}`}
            className="flex gap-4 px-4 py-3.5 text-base leading-relaxed text-primary/90 sm:px-6 sm:text-lg"
          >
            <span aria-hidden="true" className="type-caption mt-1.5 w-5 shrink-0 text-accent-soft/90">
              0{itemIndex + 1}
            </span>
            <span>{renderInline(item, `${keyPrefix}-${itemIndex}`)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function PromptList({ items, keyPrefix }: { items: string[]; keyPrefix: string }) {
  return (
    <ul className="mt-6 divide-y divide-border-subtle overflow-hidden rounded-tb-2xl border border-border bg-surface shadow-tb-card">
      {items.map((item, itemIndex) => (
        <li
          key={`${keyPrefix}-${itemIndex}`}
          className="flex gap-4 px-4 py-3.5 text-base leading-relaxed text-primary/90 sm:px-6 sm:text-lg"
        >
          <span
            aria-hidden="true"
            className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-accent/40 bg-accent/10 text-xs font-semibold text-accent-soft"
          >
            {itemIndex + 1}
          </span>
          <span className="pt-0.5">{renderInline(item, `${keyPrefix}-${itemIndex}`)}</span>
        </li>
      ))}
    </ul>
  );
}

function leadParts(text: string): { lead: string; rest: string } | null {
  const match = text.match(/^\*\*([^*]+)\*\*\s+(.*)$/);
  if (!match) return null;
  return { lead: match[1], rest: match[2] };
}

type RenderItem =
  | { kind: "block"; block: Block; index: number }
  | { kind: "prompts"; title: string; items: string[]; index: number }
  | { kind: "leads"; items: { lead: string; rest: string }[]; index: number };

function groupBlocks(blocks: Block[], promptGroups: boolean): RenderItem[] {
  const items: RenderItem[] = [];
  let i = 0;
  while (i < blocks.length) {
    const block = blocks[i];
    const next = blocks[i + 1];
    if (promptGroups && block.type === "h3" && next && next.type === "ul") {
      items.push({ kind: "prompts", title: block.text, items: next.items, index: i });
      i += 2;
      continue;
    }
    if (block.type === "p" && leadParts(block.text) && next && next.type === "p" && leadParts(next.text)) {
      const leads: { lead: string; rest: string }[] = [];
      const start = i;
      while (i < blocks.length) {
        const current = blocks[i];
        const parts = current.type === "p" ? leadParts(current.text) : null;
        if (!parts) break;
        leads.push(parts);
        i += 1;
      }
      items.push({ kind: "leads", items: leads, index: start });
      continue;
    }
    items.push({ kind: "block", block, index: i });
    i += 1;
  }
  return items;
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
  const items = groupBlocks(blocks, post.slug === "journal-prompts-for-dads");
  const firstH2 = blocks.findIndex((block) => block.type === "h2");

  return (
    <div className="article-prose">
      {items.map((item) => {
        const index = item.index;
        const key = `block-${index}`;
        if (item.kind === "prompts") {
          return <PromptGroup key={key} title={item.title} items={item.items} keyPrefix={key} />;
        }
        if (item.kind === "leads") {
          return (
            <div key={key} className="mt-6 grid grid-cols-1 gap-3">
              {item.items.map((lead, leadIndex) => (
                <div
                  key={`${key}-${leadIndex}`}
                  className="rounded-tb-card border border-border bg-surface px-4 py-4 shadow-tb-inset sm:px-5"
                >
                  <p className="type-caption text-accent-soft/90">0{leadIndex + 1}</p>
                  <p className="mt-1.5 text-base font-semibold text-primary sm:text-lg">{lead.lead.replace(/\.$/, "")}</p>
                  <p className="mt-2 text-base leading-relaxed text-secondary sm:text-lg">
                    {renderInline(lead.rest, `${key}-${leadIndex}`)}
                  </p>
                </div>
              ))}
            </div>
          );
        }
        const block = item.block;
        if (block.type === "h2") {
          const divider = index === firstH2 ? "mt-12" : "mt-14 border-t border-border-subtle pt-10";
          return (
            <h2
              key={key}
              className={`${divider} text-balance text-2xl font-semibold leading-snug tracking-tight text-primary sm:text-[1.75rem]`}
            >
              <span aria-hidden="true" className="mb-4 block h-1 w-10 rounded-full bg-accent/80" />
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
              className="relative mt-8 overflow-hidden rounded-tb-card border border-border bg-surface-raised py-5 pl-6 pr-5 shadow-tb-inset sm:py-6 sm:pl-8 sm:pr-6"
            >
              <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-accent" />
              <p className="text-pretty text-lg font-medium leading-snug text-primary sm:text-xl sm:leading-snug">
                {renderInline(block.text, key)}
              </p>
            </blockquote>
          );
        }
        if (block.type === "ul") {
          const allQuestions = block.items.length >= 3 && block.items.every((item) => item.trim().endsWith("?"));
          if (post.slug === "journal-prompts-for-dads" && allQuestions) {
            return <PromptList key={key} items={block.items} keyPrefix={key} />;
          }
          return <BulletList key={key} items={block.items} keyPrefix={key} />;
        }
        if (block.type === "ol") {
          return <StepList key={key} items={block.items} keyPrefix={key} />;
        }
        if (block.type === "photo") {
          return <PhotoFigure key={key} src={block.src} alt={block.alt} caption={block.caption} />;
        }
        if (block.type === "callout") {
          return (
            <aside
              key={key}
              className="relative mt-8 overflow-hidden rounded-tb-card border border-border bg-surface py-4 pl-6 pr-4 shadow-tb-inset sm:pl-7 sm:pr-5"
            >
              <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-accent/80" />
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
