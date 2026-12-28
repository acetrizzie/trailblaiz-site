#!/usr/bin/env node
/**
 * Lists Kit tags so you can copy the numeric id for NEXT_PUBLIC_KIT_REFERRAL_TAG_ID.
 * Usage (from trailblaiz folder):
 *   node --env-file=.env.local scripts/list-kit-tags.mjs
 */
import { readFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const envPath = resolve(root, ".env.local");

function loadEnvFile(path) {
  if (!existsSync(path)) return;
  const text = readFileSync(path, "utf8");
  for (const line of text.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let val = trimmed.slice(eq + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = val;
  }
}

loadEnvFile(envPath);

const apiKey = process.env.KIT_API_KEY;
if (!apiKey) {
  console.error("Missing KIT_API_KEY in .env.local");
  process.exit(1);
}

const res = await fetch("https://api.kit.com/v4/tags?per_page=1000", {
  headers: { "X-Kit-Api-Key": apiKey },
});

if (!res.ok) {
  console.error("Kit API error:", res.status, await res.text());
  process.exit(1);
}

const { tags } = await res.json();
console.log("\nKit tags:\n");
for (const t of tags ?? []) {
  console.log(`  id: ${t.id}  name: ${t.name}`);
}
console.log(
  '\nSet NEXT_PUBLIC_KIT_REFERRAL_TAG_ID to the id for your "referred" tag, then rebuild.\n',
);
