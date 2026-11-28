import { Button } from "@/registry/house/ui/button";
import { ListRow } from "@/registry/house/ui/card";
import { Bubble, Display, Figure, SmallPrint } from "@/registry/house/ui/drawn";
import { Input, Select } from "@/registry/house/ui/input";
import { SidebarItem } from "@/registry/house/ui/navigation";
import { Circled } from "@/registry/house/ui/pen-mark";

// Topiary's Today page, built only from @house parts. Data is a snapshot of the live board.
const repos = [
  ["topiary", "17 review · 6 failed"],
  ["coda", "1 review"],
  ["impression", "1 review"],
  ["mochi", "1 failed"],
  ["silk-remix", "10 review · 8 failed"],
];
const stale: [string, string, number][] = [
  ["SIL-912: leave real dictionary words uncorrected (only if remeasure is still over the bar)", "silk-remix", 18],
  ["SIL-979 Mobile: Create Mode UI for text posts", "silk-remix", 16],
  ["SIL-984 Styled text posts on secondary surfaces", "silk-remix", 16],
  ["gh-6638/t1: Turn on keyboard autocorrect in search (mobile and web)", "silk-remix", 3],
  ["gh-6617/t1: Decide: can users correct their birthdate to change content settings?", "silk-remix", 3],
];

export function TopiaryToday({ mode, figure }: { mode: "light" | "dark"; figure: string }) {
  return (
    <div className={`${mode} relative grid h-[760px] grid-cols-[210px_1fr] overflow-hidden rounded-house border border-ink bg-paper text-ink`}>
      <aside className="flex flex-col border-r border-ink px-3.5 pt-5 pb-3">
        <div className="mx-2 mb-5 font-display text-[28px]">
          topiary<span className="text-pen">.</span>
        </div>
        <SidebarItem active count={44}>
          Today
        </SidebarItem>
        <SmallPrint className="mx-2 mt-5 mb-2 text-[11px]">Repositories</SmallPrint>
        {repos.map(([name, meta]) => (
          <div key={name} className="px-2 py-1.5 text-[13px]">
            {name}
            <SmallPrint className="mt-0.5 block text-[11px]">{meta}</SmallPrint>
          </div>
        ))}
        <SmallPrint className="mt-auto flex justify-between border-t border-hairline px-2 pt-2.5 text-[11px]">
          <span>● mochi</span>
          <span>v0.1</span>
        </SmallPrint>
      </aside>
      <main className="relative py-10 pl-14">
        <Figure src={figure} label="Topiary" fade={["left"]} className="absolute top-8 -right-24 h-[840px] w-[500px]" />
        <SmallPrint>Fri 2026-11-27 · mochi</SmallPrint>
        <Display className="mt-2">Today</Display>
        <div className="small-print mt-3 flex gap-6 text-ink-muted">
          <span>
            <b className="text-ink">8</b> merged
          </span>
          <span>
            <b className="text-ink">44</b> need you
          </span>
          <span>
            <b className="text-ink">$96.92</b> last 24h
          </span>
        </div>
        <Bubble className="absolute top-10 right-[300px] w-[330px]">
          SIL-912 has waited 18 days.
          <br />
          Approve it, or close it?
        </Bubble>
        <div className="relative z-10 mt-7 flex w-[min(640px,calc(100%-300px))] gap-2">
          <Input placeholder="What needs doing?" aria-label="New card" />
          <Select defaultValue="topiary" aria-label="Repository" className="w-40">
            <option>topiary</option>
          </Select>
          <Button variant="main">Add</Button>
        </div>
        <div className="small-print mt-9 mb-1 flex w-[min(640px,calc(100%-300px))] items-center gap-3">
          <span>Stale in review</span>
          <i className="flex-1 border-t border-ink" />
          <span>{stale.length}</span>
        </div>
        <div className="relative z-10 w-[min(640px,calc(100%-300px))] bg-paper">
          {stale.map(([title, repo, days], i) => (
            <ListRow
              key={title}
              starred={days >= 14}
              title={title}
              meta={
                <>
                  {repo} ·{" "}
                  {i === 0 ? (
                    <Circled>
                      <b className="text-ink">{days}d</b>
                    </Circled>
                  ) : (
                    <b className="text-ink">{days}d</b>
                  )}{" "}
                  in review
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
          ))}
        </div>
      </main>
    </div>
  );
}
