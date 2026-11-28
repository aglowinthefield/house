import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { chmodSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

// scripts/sync.mjs runs unattended, so these drive it end to end with fake `npx` and `topiary` on PATH.
const script = new URL("../scripts/sync.mjs", import.meta.url).pathname;

const identical = "│ = src/styles/house.css          skip (identical)\n│ = src/components/ui/button.tsx  skip (identical)\n│ 2 files, 3 deps\n";
const behind = "│ = src/styles/house.css          skip (identical)\n│ ~ src/components/ui/button.tsx  overwrite\n⚠ 1 file will be overwritten.\n";

function setup(dryRun: string, topiaryStatus = "triage") {
  const dir = mkdtempSync(join(tmpdir(), "house-sync-"));
  const app = join(dir, "app");
  const bin = join(dir, "bin");
  mkdirSync(join(app, "src/components/ui"), { recursive: true });
  mkdirSync(join(app, "src/styles"), { recursive: true });
  mkdirSync(bin);
  writeFileSync(join(app, "src/components/ui/button.tsx"), 'import { cn } from "@/lib/utils";\n\n// @house/button: vendored from house.\nexport {};\n');
  writeFileSync(join(app, "src/styles/house.css"), "/* @house/tokens: vendored from house. */\n");
  writeFileSync(join(app, "src/app.tsx"), "export {};\n");
  const fake = (name: string, body: string) => {
    writeFileSync(join(bin, name), `#!/bin/sh\necho "$*" | tr '\\n' ' ' | sed 's/ $//' >> "${dir}/${name}.log"\necho >> "${dir}/${name}.log"\n${body}\n`);
    chmodSync(join(bin, name), 0o755);
  };
  fake("npx", `cat <<'EOF'\n${dryRun}EOF`);
  fake("topiary", `case "$1" in create) echo '{"id":"c1","status":"${topiaryStatus}"}';; *) echo '{}';; esac`);
  spawnSync("git", ["init", "-q"], { cwd: app });
  spawnSync("git", ["add", "-A"], { cwd: app });
  const run = (...flags: string[]) => spawnSync("node", [script, app, ...flags], { encoding: "utf8", env: { ...process.env, PATH: `${bin}:${process.env.PATH}` } });
  const log = (name: string) => {
    try {
      return readFileSync(join(dir, `${name}.log`), "utf8");
    } catch {
      return "";
    }
  };
  return { run, log };
}

test("up to date: exits 0 and asks shadcn only about the vendored items", () => {
  const { run, log } = setup(identical);
  const r = run();
  assert.equal(r.status, 0, r.stderr);
  assert.deepEqual(JSON.parse(r.stdout).items, ["button", "tokens"]);
  assert.deepEqual(JSON.parse(r.stdout).changed, []);
  assert.match(log("npx"), /add @house\/button @house\/tokens --dry-run --overwrite/);
});

test("behind: exits 1 and names the file that would change, without filing a card", () => {
  const { run, log } = setup(behind);
  const r = run();
  assert.equal(r.status, 1, r.stderr);
  assert.deepEqual(JSON.parse(r.stdout).changed, ["src/components/ui/button.tsx (overwrite)"]);
  assert.equal(log("topiary"), "");
});

test("behind with --card: files one keyed card and moves a new one to Ready", () => {
  const { run, log } = setup(behind);
  assert.equal(run("--card").status, 1);
  const calls = log("topiary").trim().split("\n");
  assert.match(calls[0], /^create --title Pull @house updates into app .*--key house-sync:[0-9a-f]{12} --source house-sync --json$/);
  assert.equal(calls[1], "ready c1 --yes");
});

test("an existing card stays where it is", () => {
  const { run, log } = setup(behind, "review");
  assert.equal(run("--card").status, 1);
  assert.equal(log("topiary").trim().split("\n").length, 1);
});

test("an app with no vendored files is an error, not a pass", () => {
  const dir = mkdtempSync(join(tmpdir(), "house-sync-empty-"));
  spawnSync("git", ["init", "-q"], { cwd: dir });
  const r = spawnSync("node", [script, dir], { encoding: "utf8" });
  assert.equal(r.status, 2);
  assert.match(r.stderr, /no vendored @house files/);
});
