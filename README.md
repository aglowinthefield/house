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

## Develop

`npm install`, then `npm run dev` for the hub and `npm run check` before a PR. See `AGENTS.md`.
