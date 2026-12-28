"use client";

import { useCallback, useState } from "react";

import { AppStoreScreenshot } from "@/components/screenshots/AppStoreScreenshot";
import {
  ALL_MOCK_SCREEN_IDS,
  MockScreen,
  SCENE_LABELS,
} from "@/components/screenshots/MockScreens";
import { PhoneFrame } from "@/components/screenshots/PhoneFrame";
import { APP_STORE_SCREENSHOTS, IPHONE_67 } from "@/lib/app-store-screenshots";

const PREVIEW_SCALE = 0.22;
const SCENE_PHONE_WIDTH = 260;

export default function ScreenshotsPage() {
  const [exporting, setExporting] = useState(false);

  const handleExportHint = useCallback(() => {
    setExporting(true);
    setTimeout(() => setExporting(false), 2000);
  }, []);

  return (
    <main className="mx-auto max-w-[1400px] px-6 py-10">
      <header className="mb-10 border-b border-border pb-8">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-violet-400/80">
          App Store Assets
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">
          Trailblaiz Screenshots
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          {APP_STORE_SCREENSHOTS.length} marketing frames at{" "}
          <span className="text-secondary">
            {IPHONE_67.width}×{IPHONE_67.height}px
          </span>{" "}
          (iPhone 6.7&quot;). Each frame uses CSS mockups based on your dev
          screens — swap in real captures by replacing the mock components or
          dropping PNGs into{" "}
          <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs">
            public/screenshots/raw/
          </code>
          .
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href="#export"
            onClick={handleExportHint}
            className="inline-flex items-center rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-900/30 transition hover:opacity-90"
          >
            Export PNGs
          </a>
          <span className="text-xs text-faint">
            Run{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5">
              npm run screenshots:export
            </code>{" "}
            {exporting ? "— see instructions below ↓" : ""}
          </span>
        </div>
      </header>

      {/* Export via /screenshots/frame/[id] — see npm run screenshots:export */}
      <section className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3">
        {APP_STORE_SCREENSHOTS.map((config) => (
          <article
            key={config.id}
            className="group overflow-hidden rounded-2xl border border-border bg-white/[0.02]"
          >
            <div className="overflow-hidden p-3">
              <div
                className="origin-top-left overflow-hidden rounded-xl border border-white/5"
                style={{
                  width: IPHONE_67.width * PREVIEW_SCALE,
                  height: IPHONE_67.height * PREVIEW_SCALE,
                }}
              >
                <div
                  style={{
                    transform: `scale(${PREVIEW_SCALE})`,
                    transformOrigin: "top left",
                    width: IPHONE_67.width,
                    height: IPHONE_67.height,
                  }}
                >
                  <AppStoreScreenshot config={config} previewScale={1} />
                </div>
              </div>
            </div>
            <div className="border-t border-border px-4 py-3">
              <p className="text-xs font-bold text-violet-400/80">
                #{config.id}
              </p>
              <p className="mt-0.5 text-sm font-semibold text-primary">
                {config.headline.replace(/\n/g, " ")}
              </p>
              <p className="mt-1 text-xs text-faint">{config.mockScreen}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="mt-16 border-t border-border pt-10">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-violet-400/80">
          Live &amp; Animated
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight">
          All Demo Scenes
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          Every mock screen, animated, on refresh — including legacy scenes not
          in the 8-shot App Store set. Reload the page to replay. Static exports
          above always render the settled final frame.
        </p>
        <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {ALL_MOCK_SCREEN_IDS.map((id) => (
            <div key={id} className="flex flex-col items-center">
              <PhoneFrame width={SCENE_PHONE_WIDTH}>
                <MockScreen id={id} phoneWidth={SCENE_PHONE_WIDTH} />
              </PhoneFrame>
              <p className="mt-4 text-xs font-bold uppercase tracking-widest text-muted">
                {SCENE_LABELS[id] ?? id}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12 rounded-2xl border border-border bg-white/[0.03] p-6">
        <h2 className="text-lg font-semibold">Export instructions</h2>
        <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm text-muted">
          <li>
            Serve the build:{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 text-secondary">
              npx serve out -p 3456
            </code>{" "}
            (or{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 text-secondary">
              npm run dev
            </code>
            )
          </li>
          <li>
            Export all 8 PNGs:{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 text-secondary">
              SCREENSHOTS_URL=http://localhost:3456 npm run screenshots:export
            </code>
          </li>
          <li>
            Files land in{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 text-secondary">
              public/screenshots/export/
            </code>{" "}
            as{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 text-secondary">
              01-voice.png … 08-transformation.png
            </code>
          </li>
          <li>
            Upload to App Store Connect at 1284×2778 (iPhone 6.7&quot;) — Apple
            accepts this size for all iPhone display slots.
          </li>
        </ol>
        <p className="mt-4 text-xs text-faint">
          Tip: Capture real device screenshots from the Demo Scene menu
          (Settings → tap version 5×) and replace mock content for pixel-perfect
          fidelity.
        </p>
      </section>
    </main>
  );
}
