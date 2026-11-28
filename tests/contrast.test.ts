import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { contrast, floors, parseTokens, type Mode } from "../lib/tokens.ts";

const tokens = parseTokens(readFileSync(new URL("../registry/house/styles/house.css", import.meta.url), "utf8"));

for (const mode of ["light", "dark"] as Mode[]) {
  for (const ground of ["paper", "raised"]) {
    test(`${mode}: every token meets its floor on ${ground}`, () => {
      for (const [name, min] of floors) {
        assert.ok(tokens[name], `missing token --color-${name}`);
        const ratio = contrast(tokens[name][mode], tokens[ground][mode]);
        assert.ok(ratio >= min, `${name} on ${ground} is ${ratio.toFixed(2)}:1, needs ${min}:1`);
      }
    });
  }
}

test("contrast matches known WCAG values", () => {
  assert.equal(contrast("#000000", "#FFFFFF").toFixed(2), "21.00");
  assert.equal(contrast("#777777", "#FFFFFF").toFixed(2), "4.48");
  assert.equal(contrast("#FFFFFF", "#FFFFFF"), 1);
});
