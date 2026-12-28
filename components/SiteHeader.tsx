"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { AppStoreDownload } from "@/components/AppStoreDownload";
import { BrandMark } from "@/components/BrandMark";

export function SiteHeader() {
  const [hidden, setHidden] = useState(false);
  const [elevated, setElevated] = useState(false);

  useEffect(() => {
    const sentinel = document.getElementById("header-elevate-sentinel");
    if (!sentinel) {
      setElevated(window.scrollY > 8);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => setElevated(!entry.isIntersecting),
      { threshold: 0, rootMargin: "0px" },
    );
    io.observe(sentinel);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      setHidden(y > lastY && y > 80);
      lastY = y;
      ticking = false;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-sticky border-b border-border bg-ink-950/70 pt-[env(safe-area-inset-top)] backdrop-blur transition-transform duration-300 ${
        hidden ? "-translate-y-full" : "translate-y-0"
      } ${elevated ? "shadow-tb-elevated" : ""}`}
    >
      <div className="mx-auto flex h-tb-header w-full max-w-content items-center justify-between px-4">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-3 rounded-tb-md outline-none ring-offset-2 ring-offset-background transition hover:opacity-90 focus-visible:ring-2 focus-visible:ring-white/40"
          aria-label="Trailblaiz home"
        >
          <BrandMark size={36} priority className="shrink-0" />
          <span className="truncate text-sm font-semibold tracking-tight text-primary">
            Trailblaiz
          </span>
        </Link>
        <nav
          aria-label="Primary"
          className="flex shrink-0 flex-wrap items-center justify-end gap-x-3 gap-y-1 sm:gap-x-4"
        >
          <Link
            href="/#how"
            className="rounded-tb-sm px-1 py-1 text-xs font-medium text-secondary outline-none ring-offset-2 ring-offset-background transition hover:text-primary focus-visible:ring-2 focus-visible:ring-white/40 sm:text-sm"
          >
            What&apos;s inside
          </Link>
          <Link
            href="/blog/"
            className="rounded-tb-sm px-1 py-1 text-xs font-medium text-secondary outline-none ring-offset-2 ring-offset-background transition hover:text-primary focus-visible:ring-2 focus-visible:ring-white/40 sm:text-sm"
          >
            Blog
          </Link>
          <Link
            href="/#faq"
            className="rounded-tb-sm px-1 py-1 text-xs font-medium text-secondary outline-none ring-offset-2 ring-offset-background transition hover:text-primary focus-visible:ring-2 focus-visible:ring-white/40 sm:text-sm"
          >
            FAQ
          </Link>
          <AppStoreDownload variant="badge" />
        </nav>
      </div>
    </header>
  );
}
