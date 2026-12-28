#!/usr/bin/env node
/**
 * Export Trailblaiz brand assets to high-resolution PNGs.
 *
 * Usage: npm run brand:export
 * Output: public/brand/export/{trail-symbol,wordmark}/...
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Resvg } from "@resvg/resvg-js";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const OUT_DIR = path.join(ROOT, "public", "brand", "export");
const APP_ICON = path.join(ROOT, "..", "assets", "images", "icon.png");

const SF_ROUNDED = "/System/Library/Fonts/SFNSRounded.ttf";

const BRAND = {
  ink: "#07060a",
  white: "#ffffff",
  textLight: "#F8FAFC",
  textDark: "#0F172A",
  primaryOnDark: "#818CF8",
  primaryOnLight: "#4F46E5",
  gradientTop: "#7c35d3",
  gradientBottom: "#420994",
  violetLight: "#C4B5FD",
  violetStrong: "#7C3AED",
};

const TRAIL_CENTERLINE = `M 420 1005 C 420 940, 415 890, 385 840 C 355 790, 365 740, 420 700 C 475 660, 540 640, 575 590 C 610 540, 580 500, 520 470 C 460 440, 455 400, 490 360 C 525 320, 590 280, 650 230 C 690 190, 695 140, 660 90 C 625 45, 580 25, 540 15`;

const SYMBOL_SIZES = [512, 1024, 2048, 4096];
const WORDMARK_WIDTHS = [800, 1600, 3200, 6400];

/** Mirrors lib/brandMark.ts + TodayScreen / TasksScreen styles */
const WORDMARK_TIERS = {
  hero: {
    label: "hero",
    note: "Today mic screen — fontSize 46, weight 800, letterSpacing 5.5",
    fontSize: 220,
    fontWeight: 800,
    letterSpacing: 26.3,
    viewW: 2400,
    viewH: 400,
    textY: 280,
  },
  "sub-screen": {
    label: "sub-screen",
    note: "Trails / Identity headers — fontSize 22, weight 800, letterSpacing 3",
    fontSize: 105,
    fontWeight: 800,
    letterSpacing: 14.3,
    viewW: 1400,
    viewH: 220,
    textY: 160,
  },
  "screen-label": {
    label: "screen-label",
    note: "Settings / Tasks header — fontSize 13, weight 700, letterSpacing 0.5, primary color",
    fontSize: 62,
    fontWeight: 700,
    letterSpacing: 2.4,
    viewW: 900,
    viewH: 140,
    textY: 95,
    opacity: 0.8,
    usePrimary: true,
  },
  "hero-compact": {
    label: "hero-compact",
    note: "Recording header — fontSize 13, weight 800, letterSpacing 5.5",
    fontSize: 62,
    fontWeight: 800,
    letterSpacing: 17.6,
    viewW: 1100,
    viewH: 140,
    textY: 95,
  },
};

const FONT_OPTS = fs.existsSync(SF_ROUNDED)
  ? {
      fontFiles: [SF_ROUNDED],
      defaultFontFamily: "SF Pro Rounded",
      loadSystemFonts: true,
    }
  : {
      loadSystemFonts: true,
      defaultFontFamily: "system-ui",
    };

function trailSymbolPaths(filled = false) {
  const inner = filled ? "#621db6" : "rgba(120,60,180,0.35)";
  const mid = filled ? "#8f5ace" : "rgba(143,90,206,0.62)";
  return `
  <g filter="url(#tb-shadow)">
    <path d="${TRAIL_CENTERLINE}" stroke="rgba(240,222,255,0.95)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${TRAIL_CENTERLINE}" stroke="rgba(255,255,255,0.75)" stroke-width="74" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${TRAIL_CENTERLINE}" stroke="${mid}" stroke-width="64" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${TRAIL_CENTERLINE}" stroke="${inner}" stroke-width="54" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`;
}

function trailSymbolDefs() {
  return `
  <defs>
    <linearGradient id="tb-bg" x1="512" y1="0" x2="512" y2="1024" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${BRAND.gradientTop}"/>
      <stop offset="100%" stop-color="${BRAND.gradientBottom}"/>
    </linearGradient>
    <filter id="tb-shadow" x="-30%" y="-30%" width="160%" height="160%">
      <feDropShadow dx="0" dy="8" stdDeviation="12" flood-color="#2a0660" flood-opacity="0.45"/>
    </filter>
  </defs>`;
}

function buildTrailSymbolSvg(background) {
  const bgLayer =
    background === "gradient"
      ? '<rect width="1024" height="1024" fill="url(#tb-bg)"/>'
      : background === "black"
        ? `<rect width="1024" height="1024" fill="${BRAND.ink}"/>`
        : background === "white"
          ? `<rect width="1024" height="1024" fill="${BRAND.white}"/>`
          : "";

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024" fill="none">
${trailSymbolDefs()}
${bgLayer}
${trailSymbolPaths(background === "transparent")}
</svg>`;
}

function buildWordmarkSvg(tier, { background, textColor, variant }) {
  const t = WORDMARK_TIERS[tier];
  const cx = t.viewW / 2;
  const opacity = t.opacity ?? 1;

  let bgLayer = "";
  if (background === "black") {
    bgLayer = `<rect width="${t.viewW}" height="${t.viewH}" fill="${BRAND.ink}"/>`;
  } else if (background === "white") {
    bgLayer = `<rect width="${t.viewW}" height="${t.viewH}" fill="${BRAND.white}"/>`;
  }

  let textContent;
  if (variant === "gradient") {
    textContent = `<defs>
    <linearGradient id="tb-violet" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${BRAND.violetLight}"/>
      <stop offset="100%" stop-color="${BRAND.violetStrong}"/>
    </linearGradient>
  </defs>
  <text x="${cx}" y="${t.textY}" text-anchor="middle" font-family="SF Pro Rounded, system-ui, sans-serif" font-weight="${t.fontWeight}" font-size="${t.fontSize}" letter-spacing="${t.letterSpacing}" opacity="${opacity}">
    <tspan fill="${BRAND.white}">TRAIL</tspan><tspan fill="url(#tb-violet)">BLAIZ</tspan>
  </text>`;
  } else {
    textContent = `<text x="${cx}" y="${t.textY}" text-anchor="middle" font-family="SF Pro Rounded, system-ui, sans-serif" font-weight="${t.fontWeight}" font-size="${t.fontSize}" letter-spacing="${t.letterSpacing}" fill="${textColor}" opacity="${opacity}">TRAILBLAIZ</text>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${t.viewW}" height="${t.viewH}" viewBox="0 0 ${t.viewW} ${t.viewH}">
${bgLayer}
${textContent}
</svg>`;
}

function renderSvgString(svg, width, transparent) {
  const resvg = new Resvg(Buffer.from(svg), {
    fitTo: { mode: "width", value: width },
    background: transparent ? "rgba(0,0,0,0)" : undefined,
    font: FONT_OPTS,
  });
  return resvg.render().asPng();
}

function writePng(outPath, png) {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, png);
  console.log("wrote", path.relative(ROOT, outPath));
}

async function exportTrailSymbols(manifest) {
  const symbolBg = [
    { id: "gradient", transparent: false },
    { id: "on-black", background: "black", transparent: false },
    { id: "on-white", background: "white", transparent: false },
    { id: "transparent", background: "transparent", transparent: true },
  ];

  for (const bg of symbolBg) {
    const svg = buildTrailSymbolSvg(bg.background ?? "gradient");
    for (const size of SYMBOL_SIZES) {
      const out = path.join(OUT_DIR, "trail-symbol", bg.id, `${size}.png`);
      writePng(out, renderSvgString(svg, size, bg.transparent));
    }
    manifest.trailSymbol.push({ folder: bg.id, sizes: SYMBOL_SIZES });
  }

  if (fs.existsSync(APP_ICON)) {
    for (const bg of [
      { id: "gradient", source: APP_ICON },
      { id: "on-black", fill: BRAND.ink },
      { id: "on-white", fill: BRAND.white },
    ]) {
      for (const size of SYMBOL_SIZES) {
        const out = path.join(OUT_DIR, "trail-symbol", "master", bg.id, `${size}.png`);
        fs.mkdirSync(path.dirname(out), { recursive: true });
        let pipeline = sharp(APP_ICON).resize(size, size, { kernel: sharp.kernel.lanczos3 });
        if (bg.fill) {
          const base = sharp({
            create: {
              width: size,
              height: size,
              channels: 3,
              background: bg.fill,
            },
          });
          const icon = await pipeline.toBuffer();
          pipeline = sharp(await base.png().toBuffer()).composite([{ input: icon }]);
        }
        await pipeline.png({ compressionLevel: 9 }).toFile(out);
        console.log("wrote", path.relative(ROOT, out));
      }
    }
    manifest.trailSymbol.push({
      folder: "master",
      note: "Pixel-perfect upscale of assets/images/icon.png",
      variants: ["gradient", "on-black", "on-white"],
      sizes: SYMBOL_SIZES,
    });
  }
}

function exportWordmarks(manifest) {
  const tiers = Object.keys(WORDMARK_TIERS);

  for (const tier of tiers) {
    const t = WORDMARK_TIERS[tier];
    const jobs = [];

    if (t.usePrimary) {
      jobs.push(
        { folder: "on-black", background: "black", textColor: BRAND.primaryOnDark, transparent: false },
        { folder: "on-white", background: "white", textColor: BRAND.primaryOnLight, transparent: false },
        {
          folder: "transparent-on-dark",
          background: "transparent",
          textColor: BRAND.primaryOnDark,
          transparent: true,
        },
        {
          folder: "transparent-on-light",
          background: "transparent",
          textColor: BRAND.primaryOnLight,
          transparent: true,
        },
      );
    } else {
      jobs.push(
        { folder: "on-black", background: "black", textColor: BRAND.textLight, transparent: false },
        { folder: "on-white", background: "white", textColor: BRAND.textDark, transparent: false },
        {
          folder: "transparent-on-dark",
          background: "transparent",
          textColor: BRAND.textLight,
          transparent: true,
        },
        {
          folder: "transparent-on-light",
          background: "transparent",
          textColor: BRAND.textDark,
          transparent: true,
        },
      );
    }

    if (tier === "hero") {
      jobs.push(
        {
          folder: "gradient-on-black",
          background: "black",
          variant: "gradient",
          transparent: false,
        },
        {
          folder: "gradient-transparent",
          background: "transparent",
          variant: "gradient",
          transparent: true,
        },
      );
    }

    const tierManifest = { tier, note: t.note, variants: [] };

    for (const job of jobs) {
      const svg = buildWordmarkSvg(tier, job);
      for (const width of WORDMARK_WIDTHS) {
        const out = path.join(OUT_DIR, "wordmark", tier, job.folder, `${width}.png`);
        writePng(out, renderSvgString(svg, width, job.transparent));
      }
      tierManifest.variants.push({ folder: job.folder, widths: WORDMARK_WIDTHS });
    }

    manifest.wordmark.push(tierManifest);
  }
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const manifest = {
    generatedAt: new Date().toISOString(),
    font: fs.existsSync(SF_ROUNDED) ? "SF Pro Rounded (SFNSRounded.ttf)" : "system-ui fallback",
    symbolSizes: SYMBOL_SIZES,
    wordmarkWidths: WORDMARK_WIDTHS,
    trailSymbol: [],
    wordmark: [],
    folders: {
      trailSymbol: "export/trail-symbol/{gradient|on-black|on-white|transparent|master/...}",
      wordmark: "export/wordmark/{hero|sub-screen|screen-label|hero-compact}/{on-black|on-white|transparent-on-dark|transparent-on-light|...}",
    },
  };

  await exportTrailSymbols(manifest);
  exportWordmarks(manifest);

  fs.writeFileSync(path.join(OUT_DIR, "manifest.json"), JSON.stringify(manifest, null, 2));
  console.log("done → public/brand/export/");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
