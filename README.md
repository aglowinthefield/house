# house

Ink and pen: Tom's house style as a [shadcn](https://ui.shadcn.com) registry. Quiet, dense tools in the tradition of Linear and native macOS apps, drawn by hand on top. Data and controls print in ink; the app's own voice is drawn in one blue pen.

**Hub:** https://aglowinthefield.github.io/house/ shows every token and component in light and dark.

## Use it

1. Register the namespace in your `components.json`:

   ```json
   "registries": {
     "@house": "https://aglowinthefield.github.io/house/r/{name}.json"
   }
   ```

2. Add the parts you need: `npx shadcn add @house/tokens @house/button @house/overlay`
3. Import the tokens after Tailwind: `@import "./styles/house.css";`
4. Put `.dark` on `<html>` when the system or the user asks for dark.

The files are copied into your app, so a change here never reaches an app until it pulls it. To pull an update, run `add` again with `--overwrite`. Don't edit a copied file; wrap it, so the next update can replace it.

| Item | What it gives you |
| --- | --- |
| `tokens` | Colours for both modes, display and pen fonts, radius, shadows, motion, `hovered:`/`focused:`/`pressed:` variants, `small-print` |
| `button` | Main, row, secondary and text buttons |
| `input` | Input, Textarea, native Select, FieldError |
| `checkbox` | Checkbox ticked in pen, Switch |
| `badge` | Status dot and label; the `Tone` type |
| `card` | Card with a status stripe, ListRow |
| `navigation` | SidebarItem, Tabs |
| `overlay` | Dialog, Tooltip, Toast, CommandMenu, Kbd |
| `drawn` | Display, SmallPrint, Figure, Bubble, EmptyState |
| `pen-mark` | Circle, underline, star, arrow, tick, cross, heart; Circled |

## Keep apps current

`scripts/sync.mjs <app-dir>` reports which of an app's vendored files have fallen behind the registry, without writing anything. It finds the items from the `// @house/<item>:` line in each copied file. It exits 0 when the app is up to date, 1 when it's behind and 2 when something is broken. With `--card` it also files one Topiary card (keyed, so it never duplicates) that runs the update and the app's checks.

On mochi, `ops/house-sync.timer` runs it every Monday for Topiary:

```sh
cp ops/house-sync.service ops/house-sync.timer ~/.config/systemd/user/
systemctl --user daemon-reload && systemctl --user enable --now house-sync.timer
```

Add an app by adding another `ExecStart=` line to the service. `journalctl --user -u house-sync` shows each run.

## Develop

`npm install`, then `npm run dev` for the hub and `npm run check` before a PR. See `AGENTS.md`.
