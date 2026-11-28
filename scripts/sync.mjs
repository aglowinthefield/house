#!/usr/bin/env node
// Checks whether an app's vendored @house files have fallen behind the registry, and can hand the update to Topiary.
//
//   node scripts/sync.mjs <app-dir>          print JSON; exit 0 up to date, 1 behind, 2 broken
//   node scripts/sync.mjs <app-dir> --card   also file one Topiary card (in Ready) for the update
//
// It finds the items an app uses from the "// @house/<item>:" line in each vendored file, then asks
// `shadcn add --dry-run --overwrite` which of them would change. Nothing in the app is written.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";

const SHADCN = "shadcn@4.23.1";
const [appArg, ...flags] = process.argv.slice(2);
if (!appArg) fail("usage: node scripts/sync.mjs <app-dir> [--card]");
const app = resolve(appArg);

const run = (cmd, args, opts = {}) => execFileSync(cmd, args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], ...opts });

function fail(message) {
  console.error(`house sync: ${message}`);
  process.exit(2);
}

let files;
try {
  files = run("git", ["-C", app, "ls-files"]).split("\n").filter((f) => /\.(tsx?|css)$/.test(f));
} catch {
  fail(`${app} is not a git repository`);
}

const items = new Set();
for (const file of files) {
  if (!existsSync(join(app, file))) continue;
  // The marker sits after the imports; shadcn drops a file's leading comment when it copies it.
  const head = readFileSync(join(app, file), "utf8").slice(0, 4000);
  const m = head.match(/^(?:\/\/|\/\*) @house\/([\w-]+):/m);
  if (m) items.add(m[1]);
}
if (items.size === 0) fail(`no vendored @house files in ${app}`);

let plan;
try {
  plan = run("npx", ["-y", SHADCN, "add", ...[...items].map((i) => `@house/${i}`), "--dry-run", "--overwrite", "--cwd", app], { timeout: 300_000 });
} catch (e) {
  fail(`shadcn add --dry-run failed:\n${e.stderr || e.message}`);
}

// The dry run lists each file with "skip (identical)", "overwrite" or "create".
const changed = [...plan.matchAll(/^\W*\S\s+(\S+)\s+(overwrite|create)\b/gm)].map((m) => `${m[1]} (${m[2]})`);
const result = { app, items: [...items].sort(), changed };
console.log(JSON.stringify(result, null, 2));
if (changed.length === 0) process.exit(0);

if (flags.includes("--card")) {
  const add = `npx ${SHADCN} add ${result.items.map((i) => `@house/${i}`).join(" ")} --overwrite --yes`;
  // The key is the set of changes, so a second run before the card lands finds the same card.
  const key = `house-sync:${createHash("sha256").update(changed.join("\n")).digest("hex").slice(0, 12)}`;
  const body = [
    "The @house registry has moved ahead of the copies vendored here.",
    "",
    "Files that change:",
    ...changed.map((c) => `- ${c}`),
    "",
    `1. Run \`${add}\`.`,
    "2. Run the repo's checks. Fix any fallout in this app's own code; never edit the vendored files.",
    "3. If a vendored change is wrong, say so in the review instead of patching the copy: the fix belongs in aglowinthefield/house.",
  ].join("\n");
  try {
    const card = JSON.parse(run("topiary", ["create", "--title", `Pull @house updates into ${basename(app)}`, "--body", body, "--key", key, "--source", "house-sync", "--json"], { cwd: app }));
    // An existing key returns the earlier card in whatever lane it reached; only a new one moves to Ready.
    if (card.status === "triage") run("topiary", ["ready", card.id, "--yes"], { cwd: app });
    console.error(`house sync: card ${card.id} (${card.status === "triage" ? "ready" : card.status})`);
  } catch (e) {
    fail(`could not file the Topiary card:\n${e.stderr || e.message}`);
  }
}
process.exit(1);
