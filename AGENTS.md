# house

Tom's house style as code: a shadcn registry (`@house`) and the hub that shows it, both served from GitHub Pages at https://aglowinthefield.github.io/house/. The taste and rules live in the `house-style` skill (`aglowinthefield/skills`); this repo holds the parts. Treat `DESIGN.md` as the source of truth for visual decisions, and load the `house-style` skill for UI work.

## Philosophy

Design decisions follow [Tom's philosophy](https://github.com/aglowinthefield/skills/blob/main/philosophy/PHILOSOPHY.md). Apps vendor these components with `shadcn add`; nothing here is a runtime dependency of another project.

## Layout

- `registry/house/styles/house.css`: every token. Light values sit in `@theme`, dark values in `.dark`. `lib/tokens.ts` parses this file for the hub and the contrast test, so it stays the one copy.
- `registry/house/ui/*.tsx`: the components. Import `cn` from `@/lib/utils` and siblings from `@/registry/house/ui/...`; `shadcn add` rewrites both paths for the consuming app.
- `registry.json`: the item list. Every file under `registry/house` belongs to an item.
- `scripts/sync.mjs`: reports an app's drift from the registry and, with `--card`, files a Topiary card for it. `ops/` holds the weekly systemd timer that runs it on mochi.
- `hub/`: the hub page. It renders the real components, light beside dark, plus Topiary's Today page as the reference build.

## Rules

- Change a component, its hub section and `DESIGN.md` in the same PR.
- Interaction states use the `hovered:`, `focused:` and `pressed:` variants from `house.css`, not `hover:`, so the hub can preview them with `data-force`.
- Every component file keeps its `// @house/<item>:` line after the imports. sync.mjs finds an app's items by it, and shadcn drops a file's leading comment, so it can't go first.
- No app-specific parts. A piece only Topiary uses stays in Topiary.
- A token change must keep `npm test` green: it checks every colour against the contrast floors in both modes.

## Commands

- `npm run dev`: the hub with hot reload, at http://localhost:5173/house/.
- `npm run check`: registry build, typecheck, site build, contrast tests, Playwright smoke tests and the DESIGN.md lint. CI runs the same.
