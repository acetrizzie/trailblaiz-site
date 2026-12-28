#!/usr/bin/env node
/**
 * Export App Store screenshots — one PNG per frame page.
 * Serve the static build first: npx serve out -p 3456
 * Or run dev server: npm run dev
 *
 * Usage: npm run screenshots:export
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const OUT_DIR = path.join(ROOT, "public", "screenshots", "export");
const BASE_URL = process.env.SCREENSHOTS_URL ?? "http://localhost:3000";

const FRAMES = [
  { id: 1, slug: "01-voice" },
  { id: 2, slug: "02-insights" },
  { id: 3, slug: "03-growth" },
  { id: 4, slug: "04-open-loops" },
  { id: 5, slug: "05-ask" },
  { id: 6, slug: "06-weekly" },
  { id: 7, slug: "07-next-move" },
  { id: 8, slug: "08-ask" },
];

const WIDTH = 1284;
const HEIGHT = 2778;

async function main() {
  let puppeteer;
  try {
    puppeteer = await import("puppeteer");
  } catch {
    console.error("puppeteer not installed. Run: npm install --save-dev puppeteer");
    process.exit(1);
  }

  await mkdir(OUT_DIR, { recursive: true });

  const browser = await puppeteer.default.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: WIDTH, height: HEIGHT, deviceScaleFactor: 1 });

  try {
    for (const frame of FRAMES) {
      const url = `${BASE_URL}/screenshots/frame/${frame.id}`;
      console.log(`Capturing ${frame.slug} …`);
      await page.goto(url, { waitUntil: "networkidle0", timeout: 60000 });
      await page.waitForSelector("[data-screenshot]", { timeout: 15000 });

      const outPath = path.join(OUT_DIR, `${frame.slug}.png`);
      const el = await page.$("[data-screenshot]");
      if (el) {
        await el.screenshot({ path: outPath, type: "png" });
      } else {
        await page.screenshot({ path: outPath, type: "png", clip: { x: 0, y: 0, width: WIDTH, height: HEIGHT } });
      }
      console.log(`✓ ${frame.slug}.png (${WIDTH}×${HEIGHT})`);
    }

    await writeFile(
      path.join(OUT_DIR, "manifest.json"),
      JSON.stringify(
        {
          exportedAt: new Date().toISOString(),
          size: { width: WIDTH, height: HEIGHT },
          files: FRAMES.map((f) => `${f.slug}.png`),
        },
        null,
        2
      )
    );
    console.log(`\nDone — ${FRAMES.length} files in public/screenshots/export/`);
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
