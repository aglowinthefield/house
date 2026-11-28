// Reads the colour tokens out of house.css so the hub and the tests measure the shipped values, not a copy.
export type Mode = "light" | "dark";
export type Tokens = Record<string, Record<Mode, string>>;

export function parseTokens(css: string): Tokens {
  const block = (selector: RegExp) => css.match(selector)?.[1] ?? "";
  const read = (text: string) => Object.fromEntries([...text.matchAll(/--color-([\w-]+):\s*(#[0-9a-f]{6});/gi)].map((m) => [m[1], m[2].toUpperCase()]));
  const light = read(block(/@theme\s*\{([^}]*)\}/));
  const dark = read(block(/\n\.dark\s*\{([^}]*)\}/));
  const tokens: Tokens = {};
  for (const name of Object.keys(light)) {
    if (!dark[name]) throw new Error(`--color-${name} has no dark value in .dark`);
    tokens[name] = { light: light[name], dark: dark[name] };
  }
  return tokens;
}

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG contrast ratio between two #rrggbb colours. */
export function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** The floors from house-style, as [foreground token, minimum ratio] against paper and raised. */
export const floors: [string, number][] = [
  ["ink", 7],
  ["ink-muted", 4.5],
  ["pen", 4.5],
  ["ink-faint", 3],
  ["hairline", 1.5],
  ["status-neutral", 3],
  ["status-attention", 3],
  ["status-info", 3],
  ["status-success", 3],
  ["status-danger", 3],
  ["status-warning", 3],
  ["status-other", 3],
];
