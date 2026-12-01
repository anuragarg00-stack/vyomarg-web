import { SpotTile, type SpotIcon, type SpotTone } from "@/components/illustrations/spots";
import { Sparkle } from "@/components/motion/Doodles";
import { cn } from "@/lib/utils";

const PLACES = [
  "left-[2%] top-[26%] w-[33%] -rotate-12",
  "left-[32%] top-[2%] z-10 w-[37%] rotate-3",
  "right-[1%] top-[40%] w-[33%] rotate-12",
] as const;

/** Three large tilted illustration tiles on a soft orbit, for pages with no screen to show. */
export function TileFan({
  tiles,
  className,
}: {
  tiles: readonly [Tile, Tile, Tile];
  className?: string;
}) {
  return (
    <div aria-hidden className={cn("relative mx-auto aspect-[5/4] w-full max-w-[30rem]", className)}>
      <svg viewBox="0 0 500 400" className="absolute inset-0 size-full overflow-visible" fill="none">
        <ellipse cx="250" cy="206" rx="236" ry="128" transform="rotate(-14 250 206)" className="stroke-clay-400" strokeWidth="2.5" />
        <ellipse
          cx="250"
          cy="206"
          rx="196"
          ry="96"
          transform="rotate(-14 250 206)"
          className="stroke-ice-400"
          strokeWidth="2"
          strokeDasharray="2 12"
          strokeLinecap="round"
        />
      </svg>
      {tiles.map((tile, i) => (
        <span key={i} className={cn("absolute", PLACES[i])}>
          <span className="animate-bob block aspect-square" style={{ animationDelay: `${-i * 1.1}s` }}>
            <SpotTile
              icon={tile.icon}
              tone={tile.tone}
              size="xl"
              className="size-full border-[3px] border-prussian-950 p-[16%] shadow-[5px_6px_0_var(--color-prussian-950)]"
            />
          </span>
        </span>
      ))}
      <Sparkle className="top-[6%] right-[14%] size-7 text-flare-500" />
      <Sparkle className="bottom-[10%] left-[20%] size-6 text-clay-500" delay={-2} />
    </div>
  );
}

type Tile = { icon: SpotIcon; tone: SpotTone };
