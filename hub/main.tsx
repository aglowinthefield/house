import { StrictMode, useEffect, useState, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import "./hub.css";
import houseCss from "../registry/house/styles/house.css?raw";
import aliceLine from "./alice-line.png";
import { contrast, parseTokens, type Mode } from "@/lib/tokens";
import { Badge, type Tone } from "@/registry/house/ui/badge";
import { Button } from "@/registry/house/ui/button";
import { Card, ListRow } from "@/registry/house/ui/card";
import { Checkbox, Switch } from "@/registry/house/ui/checkbox";
import { Bubble, Display, EmptyState, Figure, SmallPrint } from "@/registry/house/ui/drawn";
import { FieldError, Input, Select, Textarea } from "@/registry/house/ui/input";
import { SidebarItem, Tabs, TabsList, TabsTrigger } from "@/registry/house/ui/navigation";
import { CommandInput, CommandItem, CommandMenu, DialogFooter, DialogPanel, Kbd, Toast, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/registry/house/ui/overlay";
import { PenMark, type Mark } from "@/registry/house/ui/pen-mark";
import { AliceToday } from "./alice-today";

const tokens = parseTokens(houseCss);
const sections = [
  ["principles", "Principles"],
  ["palette", "Palette"],
  ["type", "Type"],
  ["buttons", "Buttons"],
  ["inputs", "Inputs"],
  ["components", "Components"],
  ["pen", "Pen marks"],
  ["reference", "Reference build"],
  ["use", "Use it"],
] as const;

/** Renders its children twice: paper on the left, the inverted print on the right. */
function Pair({ children }: { children: ReactNode | ((mode: Mode) => ReactNode) }) {
  return (
    <div className="grid grid-cols-1 overflow-hidden rounded-house border border-ink lg:grid-cols-2">
      {(["light", "dark"] as const).map((mode) => (
        <div key={mode} className={`${mode} relative bg-paper p-6 text-ink [&+&]:border-t [&+&]:border-ink lg:[&+&]:border-t-0 lg:[&+&]:border-l`}>
          <SmallPrint className="absolute top-2 right-2.5 text-[10px]">{mode}</SmallPrint>
          {typeof children === "function" ? children(mode) : children}
        </div>
      ))}
    </div>
  );
}

function Section({ id, n, title, note, children }: { id: string; n: string; title: string; note?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-6 pt-11">
      <div className="small-print mb-1.5 flex items-center gap-3">
        <span>{n}</span>
        <i className="flex-1 border-t border-ink" />
        <span>{title}</span>
      </div>
      <h2 className="mt-2.5 mb-1 text-lg font-semibold">{title}</h2>
      {note && <p className="mt-0 mb-4 max-w-[70ch] text-ink-muted">{note}</p>}
      {children}
    </section>
  );
}

const Label = ({ children }: { children: ReactNode }) => <SmallPrint className="mb-1.5 block">{children}</SmallPrint>;

function Swatches({ mode }: { mode: Mode }) {
  const roles: [string, string][] = [
    ["paper", "Ground"],
    ["raised", "Cards, dialogs"],
    ["ink", "Text, lines, solid buttons"],
    ["ink-muted", "Secondary text, small print"],
    ["ink-faint", "Marks, disabled borders"],
    ["hairline", "Row dividers"],
    ["pen", "The app's voice, focus"],
    ["pen-wash", "Hover on quiet items"],
  ];
  return (
    <div className="grid grid-cols-2 gap-2.5 xl:grid-cols-4">
      {roles.map(([name, role]) => {
        const hex = tokens[name][mode];
        return (
          <div key={name} className="overflow-hidden rounded-house border border-ink">
            <div className="h-11 border-b border-ink" style={{ background: hex }} />
            <div className="px-2 py-1.5 text-xs">
              <div>
                <b>{name}</b> <span className="small-print text-[10px]">{hex}</span>
              </div>
              <div className="small-print text-[10px] text-ink-muted">{name === "paper" ? "ground" : `${contrast(hex, tokens.paper[mode]).toFixed(2)}:1`}</div>
              <div className="text-ink-muted">{role}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

const tones: Tone[] = ["neutral", "attention", "info", "success", "danger", "warning", "other"];
const marks: [Mark, string][] = [
  ["circle", "Circle · focus"],
  ["underline", "Underline · current"],
  ["star", "Star · needs you"],
  ["arrow", "Arrow · note to subject"],
  ["tick", "Tick · done"],
  ["cross", "Cross · rejected"],
  ["heart", "Heart · thanks"],
];
const states = [
  ["Default", undefined],
  ["Hover", "hover"],
  ["Focus", "focus"],
  ["Pressed", "pressed"],
] as const;

function Hub() {
  const [current, setCurrent] = useState("principles");
  useEffect(() => {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)), { rootMargin: "-30% 0px -60% 0px" });
    document.querySelectorAll("section").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <TooltipProvider delayDuration={300}>
      <div className="grid min-h-screen grid-cols-[200px_1fr]">
        <nav className="sticky top-0 flex h-screen flex-col gap-0.5 border-r border-ink px-3.5 py-6">
          <div className="mx-2 mb-5 font-display text-[26px]">
            house<span className="text-pen">.</span>
          </div>
          {sections.map(([id, label]) => (
            <SidebarItem key={id} href={`#${id}`} active={current === id}>
              {label}
            </SidebarItem>
          ))}
          <SmallPrint className="mt-auto border-t border-hairline px-2 pt-2.5 text-[10px]">
            <a href="https://github.com/aglowinthefield/house" className="text-inherit">
              aglowinthefield/house
            </a>
          </SmallPrint>
        </nav>

        <main className="max-w-[1240px] overflow-hidden px-14 pb-24">
          <header className="relative -mr-14 h-[340px] overflow-hidden">
            <SmallPrint className="absolute top-11">house · ink and pen</SmallPrint>
            <Display className="absolute top-16">House style</Display>
            <div className="small-print absolute top-[152px] flex gap-6 text-ink-muted">
              <span>Ink for the software</span>
              <span>Blue pen for the app's voice</span>
            </div>
            <p className="absolute top-[190px] w-[470px] text-ink-muted">
              Quiet, dense, legible tools in the tradition of Linear and native macOS apps, drawn by hand on top, after izm_ni and mmqz8. Every part below is a real component from the{" "}
              <a href="#use" className="text-inherit decoration-pen underline-offset-3">
                @house registry
              </a>
              . The taste lives in the house-style skill.
            </p>
            <Bubble className="absolute top-14 right-[300px] w-[290px]">
              Ink prints the software.
              <br />I write in pen.
            </Bubble>
            <Figure src={aliceLine} label="Alice, drawn in line" fade={["left", "bottom"]} className="absolute top-3.5 -right-1 h-[504px] w-[300px]" />
          </header>

          <Section id="principles" n="01" title="Principles">
            <ul className="m-0 grid list-none grid-cols-1 gap-x-10 p-0 lg:grid-cols-2">
              {[
                ["Colour is meaning.", "Status, diffs, links, danger. Structure is paper, ink and two greys."],
                ["Ink and pen.", "Data and controls print in ink. The app's own voice is drawn in one blue pen."],
                ["Loud and quiet.", "One display title per page over small mechanical print. Rows stay dense."],
                ["Line before fill.", "Outlined controls, hairline rows, no filled sidebar pills."],
                ["Controls stay controls.", "Solid, outlined or underlined, by importance. Hover fills with ink."],
                ["Text informs.", "Every word and every pen mark points at something true."],
                ["Both modes.", "Light is paper and ink; dark is the same print inverted."],
                ["Contrast floors.", "Body 7:1, secondary 4.5:1, marks 3:1, borders 1.5:1."],
                ["Motion smooths.", "120 to 200 ms, ease-out, off under reduced motion."],
                ["Flat structure.", "One level of container; a card never holds cards."],
              ].map(([b, t]) => (
                <li key={b} className="border-b border-hairline py-2.5">
                  <b className="font-semibold">{b}</b> {t}
                </li>
              ))}
            </ul>
          </Section>

          <Section id="palette" n="02" title="Palette" note="Six neutral roles do the structure; pen is the one hue the app writes with. Values and ratios are read from house.css itself. Status tones mark stripes, dots and errors only.">
            <Pair>{(mode) => <PaletteBody mode={mode} />}</Pair>
          </Section>

          <Section id="type" n="03" title="Type" note="Four voices, each with one job. The display face appears once per page. The pen hand belongs to the pen layer and never sets labels, buttons or data.">
            <Pair>
              {[
                ["Display 76", <span className="font-display text-[56px] leading-none">Today</span>],
                ["Heading 18", <span className="text-lg font-semibold">Stale in review</span>],
                ["Body 14", <span>Approve and merge into local main</span>],
                ["Sidebar 13", <span className="text-[13px]">silk-remix</span>],
                ["Small 12", <span className="text-xs text-ink-muted">Run again on current main</span>],
                [
                  "Print 11",
                  <SmallPrint>
                    silk-remix · <b className="text-ink">18d</b> in review
                  </SmallPrint>,
                ],
                ["Code", <span className="font-mono text-[13px]">alice/0f651dff · src/fetch.ts</span>],
                ["Pen 16", <span className="font-pen text-base text-pen">SIL-912 has waited 18 days.</span>],
              ].map(([label, sample], i) => (
                <div key={i} className="grid grid-cols-[110px_1fr] items-baseline gap-3.5 border-b border-hairline py-2 last:border-b-0">
                  <SmallPrint>{label}</SmallPrint>
                  {sample}
                </div>
              ))}
            </Pair>
          </Section>

          <Section id="buttons" n="04" title="Buttons" note="Importance sets the style: solid ink for the one main action, an offset shadow for a primary that repeats on every row, an outline for secondary, underlined text for the least. Pressing pushes a button into its shadow.">
            <Pair>
              <div className="grid grid-cols-[64px_repeat(5,auto)] items-center gap-x-4 gap-y-3.5">
                <span />
                {[...states.map(([l]) => l), "Disabled"].map((l) => (
                  <SmallPrint key={l}>{l}</SmallPrint>
                ))}
                {(
                  [
                    ["Main", "main", "md", "Add"],
                    ["Row", "row", "sm", "Approve"],
                    ["Second", "secondary", "sm", "Run again"],
                    ["Text", "text", "sm", "Close"],
                  ] as const
                ).map(([label, variant, size, text]) => (
                  <div key={label} className="contents">
                    <SmallPrint>{label}</SmallPrint>
                    {states.map(([s, force]) => (
                      <span key={s}>
                        <Button variant={variant} size={size} data-force={force} tabIndex={force ? -1 : undefined}>
                          {text}
                        </Button>
                      </span>
                    ))}
                    <span>
                      <Button variant={variant} size={size} disabled>
                        {text}
                      </Button>
                    </span>
                  </div>
                ))}
              </div>
            </Pair>
          </Section>

          <Section id="inputs" n="05" title="Inputs" note="Outlined fields on paper. Focus draws a pen ring; an invalid field turns its border to danger and says what to fix in one line.">
            <Pair>
              <div className="grid grid-cols-2 items-start gap-x-4 gap-y-3.5">
                <Input placeholder="What needs doing?" aria-label="New card" />
                <Input defaultValue="Fix sync on resume" data-force="focus" aria-label="Focused example" />
                <div>
                  <Input defaultValue="alice/" aria-invalid aria-describedby="branch-error" aria-label="Branch" />
                  <FieldError id="branch-error">Branch names need a card ID after the slash.</FieldError>
                </div>
                <Input disabled defaultValue="silk-remix" aria-label="Repository" />
                <Select defaultValue="alice" aria-label="Repository">
                  <option>alice</option>
                  <option>coda</option>
                  <option>silk-remix</option>
                </Select>
                <Textarea defaultValue="Describe the change you want." aria-label="Description" rows={2} />
                <label className="flex items-center gap-2">
                  <Checkbox defaultChecked /> Auto-collapse empty lanes
                </label>
                <label className="flex items-center gap-2">
                  <Checkbox /> Push after merge
                </label>
                <label className="flex items-center gap-2">
                  <Switch defaultChecked /> Run on approve
                </label>
                <label className="flex items-center gap-2">
                  <Switch /> Notify on failure
                </label>
              </div>
            </Pair>
          </Section>

          <Section id="components" n="06" title="Components" note="Floating layers (dialogs, menus, toasts, tooltips) get a hard ink shadow in place of a blur; everything else sits flat on the paper.">
            <Pair>
              <div className="flex flex-col gap-6.5">
                <div>
                  <Label>List row</Label>
                  <div className="pl-6.5">
                    <ListRow
                      starred
                      title="SIL-912: leave real dictionary words uncorrected"
                      meta={
                        <>
                          silk-remix · <b className="text-ink">18d</b> in review
                        </>
                      }
                      actions={
                        <>
                          <Button variant="row" size="sm">
                            Approve
                          </Button>
                          <Button size="sm">Run again on current main</Button>
                          <Button variant="text" size="sm">
                            Close
                          </Button>
                        </>
                      }
                    />
                  </div>
                </div>
                <div className="flex flex-wrap items-start gap-7">
                  <div>
                    <Label>Sidebar</Label>
                    <div className="w-52">
                      <SidebarItem active count={44}>
                        Today
                      </SidebarItem>
                      <SidebarItem count={17} data-force="hover">
                        alice
                      </SidebarItem>
                      <SidebarItem count={1}>coda</SidebarItem>
                    </div>
                  </div>
                  <div>
                    <Label>Card</Label>
                    <Card tone="info" className="w-64">
                      <div className="text-[13px] font-medium">Paginate the orders API</div>
                      <div className="mt-0.5 mb-2 text-xs text-ink-muted">Cursor pagination with a stable sort.</div>
                      <div className="flex justify-between">
                        <SmallPrint>acme</SmallPrint>
                        <Badge tone="info" hollow>
                          Running
                        </Badge>
                      </div>
                    </Card>
                  </div>
                </div>
                <div>
                  <Label>Badges</Label>
                  <div className="flex flex-wrap gap-x-4 gap-y-2">
                    {tones.map((t) => (
                      <Badge key={t} tone={t}>
                        {t}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <Label>Tabs</Label>
                  <Tabs defaultValue="review">
                    <TabsList>
                      <TabsTrigger value="overview">Overview</TabsTrigger>
                      <TabsTrigger value="review">Review</TabsTrigger>
                      <TabsTrigger value="attempts">Attempts (1)</TabsTrigger>
                      <TabsTrigger value="discuss">Discuss</TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>
                <div className="flex flex-wrap items-start gap-7">
                  <div>
                    <Label>Dialog</Label>
                    <DialogPanel className="w-90">
                      <h3 className="mt-0 mb-1.5 text-base font-semibold">Close without merging?</h3>
                      <p className="mt-0 mb-4 text-sm text-ink-muted">The worktree and branch alice/0f651dff are deleted.</p>
                      <DialogFooter>
                        <Button variant="text" size="sm">
                          Cancel
                        </Button>
                        <Button variant="main" size="sm">
                          Close card
                        </Button>
                      </DialogFooter>
                    </DialogPanel>
                  </div>
                  <div>
                    <Label>Command menu</Label>
                    <CommandMenu className="w-75" role="listbox">
                      <CommandInput defaultValue="appr" aria-label="Command" />
                      <CommandItem active shortcut="A">
                        Approve and merge
                      </CommandItem>
                      <CommandItem shortcut="R">Request changes</CommandItem>
                      <CommandItem shortcut="⇧R">Run again</CommandItem>
                    </CommandMenu>
                  </div>
                </div>
                <div className="flex flex-wrap items-end gap-7">
                  <div>
                    <Label>Toast</Label>
                    <Toast action={<Button size="sm">Retry</Button>}>Merge failed: conflicts in src/app.ts.</Toast>
                  </div>
                  <div className="pb-1">
                    <Label>Tooltip</Label>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button size="sm">Hover me</Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        New card <Kbd>N</Kbd>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                </div>
                <div>
                  <Label>Empty state</Label>
                  <EmptyState action={<Button size="sm">New card</Button>}>Nothing waiting on you.</EmptyState>
                </div>
              </div>
            </Pair>
          </Section>

          <Section id="pen" n="07" title="Pen marks" note="The whole vocabulary of the pen layer. Each mark points at something real: a circle around the number that matters, a star beside what needs you, an arrow from a note to its subject.">
            <Pair>
              <div className="grid grid-cols-4 gap-4.5 text-center">
                {marks.map(([m, label]) => (
                  <div key={m}>
                    <PenMark mark={m} className="mx-auto h-14 w-full max-w-28" />
                    <SmallPrint className="block text-[10px]">{label}</SmallPrint>
                  </div>
                ))}
                <div>
                  <Bubble tail="down" className="mx-auto w-fit px-4 py-2.5 text-sm">
                    Approve it?
                  </Bubble>
                  <SmallPrint className="mt-8 block text-[10px]">Bubble · the app speaks</SmallPrint>
                </div>
              </div>
            </Pair>
          </Section>

          <Section id="reference" n="08" title="Reference build" note="Alice's Today page, assembled only from the components above. Alice keeps her own pieces (this layout, her drawing); the parts come from the registry.">
            <div className="flex flex-col gap-4">
              <AliceToday mode="light" figure={aliceLine} />
              <AliceToday mode="dark" figure={aliceLine} />
            </div>
          </Section>

          <Section id="use" n="09" title="Use it" note="Components are copied into each app, so a change here never breaks an app at runtime. Re-run add to pull an update.">
            <div className="rounded-house border border-ink p-6">
              <ol className="m-0 flex list-decimal flex-col gap-3 pl-5 text-sm">
                <li>
                  Register the namespace in <code className="font-mono text-[13px]">components.json</code>:
                  <pre className="mt-1.5 overflow-x-auto rounded-house border border-hairline p-2.5 font-mono text-xs">{`"registries": {\n  "@house": "https://aglowinthefield.github.io/house/r/{name}.json"\n}`}</pre>
                </li>
                <li>
                  Add what you need: <code className="font-mono text-[13px]">npx shadcn add @house/tokens @house/button</code>
                </li>
                <li>
                  Import the tokens after Tailwind: <code className="font-mono text-[13px]">@import "./styles/house.css";</code>
                </li>
                <li>Never edit a copied file. Wrap it instead, so the next add can overwrite it.</li>
                <li>
                  Check for updates with <code className="font-mono text-[13px]">node scripts/sync.mjs path/to/app</code>; on mochi a weekly timer does it and files an Alice card when an app is behind.
                </li>
              </ol>
            </div>
          </Section>
        </main>
      </div>
    </TooltipProvider>
  );
}

function PaletteBody({ mode }: { mode: Mode }) {
  return (
    <>
      <Swatches mode={mode} />
      <div className="mt-4.5 flex flex-wrap gap-x-4 gap-y-2">
        {tones.map((t) => (
          <Badge key={t} tone={t}>
            {t} <span className="text-[10px] text-ink-muted">{contrast(tokens[`status-${t}`][mode], tokens.paper[mode]).toFixed(1)}:1</span>
          </Badge>
        ))}
      </div>
    </>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Hub />
  </StrictMode>,
);
