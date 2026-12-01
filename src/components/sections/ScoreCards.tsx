import { SpotBrowser, SpotChecklist, SpotFactory, SpotGift, SpotTile, type SpotIcon, type SpotTone } from "@/components/illustrations/spots";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

const SCORES: { name: string; use: string; looksFor: string; body: string; icon: SpotIcon; tile: SpotTone }[] = [
  {
    name: "ERP",
    use: "If you sell ERP software",
    looksFor: "Manufacturers, corporates and exporters",
    body: "A website on file and two or more phone numbers add points. For some lists, the kind of list and a landline add points too.",
    icon: SpotFactory,
    tile: "ice",
  },
  {
    name: "Loyaltyiz",
    use: "If you sell loyalty programmes",
    looksFor: "Manufacturers and dealers in certain industries",
    body: "Building materials score highest. Electricals, furniture, interiors and stone add points too.",
    icon: SpotGift,
    tile: "peach",
  },
  {
    name: "Website",
    use: "If you sell websites",
    looksFor: "Companies with no website on file",
    body: "Manufacturers, corporates and consumer-facing industries get extra points. Nothing checks the web itself.",
    icon: SpotBrowser,
    tile: "clay",
  },
  {
    name: "Confidence",
    use: "About the record itself",
    looksFor: "Where the record came from and what it holds",
    body: "It uses the kind of list and, for lists that go through our clean-up tool, whether key details are on file. It doesn't check whether those details are correct.",
    icon: SpotChecklist,
    tile: "white",
  },
];

/** What each of the four scores looks for. */
export function ScoreCards({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  const dark = tone === "dark";
  return (
    <Stagger className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-4", className)}>
      {SCORES.map((s) => (
        <StaggerItem key={s.name}>
          <div
            className={cn(
              "flex h-full flex-col rounded-3xl border p-6",
              dark ? "border-white/15 bg-white/[0.06] backdrop-blur-sm" : "border-ice-200 bg-white",
            )}
          >
            <SpotTile icon={s.icon} size="lg" tone={!dark && s.tile === "white" ? "ice" : s.tile} />
            <h3 className={cn("mt-5 font-display text-xl font-bold", dark ? "text-white" : "text-prussian-950")}>{s.name}</h3>
            <p className={cn("mt-0.5 text-sm", dark ? "text-white/75" : "text-prussian-500")}>{s.use}</p>
            <p className={cn("mt-4 font-semibold", dark ? "text-clay-300" : "text-royal-700")}>{s.looksFor}</p>
            <p className={cn("mt-2 text-[0.9375rem] leading-relaxed", dark ? "text-white/80" : "text-prussian-600")}>{s.body}</p>
          </div>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
