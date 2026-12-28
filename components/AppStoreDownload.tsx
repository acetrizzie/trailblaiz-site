import { memo } from "react";
import { siteConfig } from "@/lib/site";

type Props = {
  className?: string;
  variant?: "badge" | "button";
};

/** App Store link — set NEXT_PUBLIC_APP_STORE_URL when the listing is live. */
function AppStoreDownloadComponent({
  className = "",
  variant = "badge",
}: Props) {
  const url = siteConfig.appStoreUrl;

  if (variant === "button") {
    if (url) {
      return (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center justify-center tb-btn rounded-tb-button border border-border-strong bg-white/[0.08] px-5 py-3 text-sm font-semibold text-primary transition hover:bg-white/[0.12] ${className}`}
          aria-label="Download on the App Store"
        >
          Download on the App Store
        </a>
      );
    }

    return (
      <span
        aria-disabled="true"
        className={`inline-flex cursor-not-allowed items-center justify-center rounded-tb-button border border-border bg-surface-raised px-5 py-3 text-sm font-semibold text-faint ${className}`}
        title="App Store link will go here once the listing is live"
      >
        Download on the App Store, coming soon
      </span>
    );
  }

  if (url) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-2 tb-btn rounded-tb-button border border-border-strong bg-black/40 px-4 py-2.5 text-sm font-medium text-primary transition hover:bg-black/55 ${className}`}
        aria-label="Download on the App Store"
      >
        <AppleLogo />
        <span>
          <span className="block text-[10px] leading-none text-muted">
            Download on the
          </span>
          <span className="block text-base leading-tight">App Store</span>
        </span>
      </a>
    );
  }

  return (
    <span
      aria-disabled="true"
      className={`inline-flex cursor-not-allowed items-center gap-2 rounded-tb-button border border-dashed border-border-strong bg-surface px-4 py-2.5 text-sm text-faint ${className}`}
      title="Set NEXT_PUBLIC_APP_STORE_URL when the listing is live"
    >
      <AppleLogo muted />
      <span>
        <span className="block text-[10px] leading-none">App Store</span>
        <span className="block text-xs leading-tight">Coming soon</span>
      </span>
    </span>
  );
}

function AppleLogo({ muted = false }: { muted?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`h-7 w-7 shrink-0 ${muted ? "fill-white/35" : "fill-primary"}`}
    >
      <path d="M17.05 12.64c-.02-2.14 1.75-3.17 1.83-3.22-1-.14-1.95-.6-2.48-1.22-.56-.65-.87-1.48-.85-2.35-.02-1.01.27-1.98.81-2.78 1.08-1.57 2.95-1.7 3.66-1.72-.86 1.1-1.04 2.63-.4 3.92.63 1.28 1.92 2.08 3.28 2.02-.15.67-.39 1.32-.72 1.93-1.16 2.01-3.24 3.55-5.23 3.44-.2-.01-.4-.03-.6-.05-.01 0-.02 0-.03-.01-.01 0-.02 0-.03.01-2.01.12-3.84-1.36-4.84-1.36-.99 0-2.52 1.31-4.15 1.28-2.11-.04-4.05-1.23-5.14-3.12-2.2-3.82-.56-9.47 1.57-12.57.78-1.13 1.71-2.4 2.93-2.35 1.18.05 1.62.76 3.04.76 1.4 0 1.8-.76 3.03-.74 1.24.02 2.03 1.13 2.8 2.27 1.76 2.56 1.24 6.35.59 8.39zM14.03 3.5c.65-.79 1.08-1.89.96-2.99-.93.04-2.06.62-2.73 1.41-.6.69-1.12 1.8-.98 2.86 1.04.08 2.1-.53 2.75-1.28z" />
    </svg>
  );
}

export const AppStoreDownload = memo(AppStoreDownloadComponent);
