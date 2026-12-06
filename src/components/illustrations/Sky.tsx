import { cn } from "@/lib/utils";

/*
 * The night sky behind the dark bands. Everything here is decorative, so it is hidden from
 * assistive technology, and it holds still for visitors who prefer less motion.
 */

type Star = { x: number; y: number; r: number; o: number; twinkle: number | null; warm: boolean };

/** A fixed sequence, so the server and the browser draw the same sky. */
function makeStars(count: number, seed: number): Star[] {
  let s = seed;
  const next = () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
  return Array.from({ length: count }, () => {
    const size = next();
    return {
      x: Math.round(next() * 14400) / 10,
      y: Math.round(next() ** 1.15 * 9000) / 10,
      r: Math.round((0.5 + size ** 4 * 1.5) * 100) / 100,
      o: Math.round((0.25 + next() * 0.6) * 100) / 100,
      twinkle: next() > 0.72 ? Math.round(next() * 45) / 10 : null,
      warm: next() > 0.88,
    };
  });
}

const STARS = makeStars(150, 20771);

/** The twinkling stars fade in this many groups, spread through one twinkle. */
const TWINKLE_LAYERS = 3;
/** The length of one twinkle: --animate-twinkle in globals.css. */
const TWINKLE_SECONDS = 4.5;

/** Stars that look alike, drawn as one path. `layer` is null for stars that hold still. */
type Dots = { key: string; layer: number | null; d: string; width: number; opacity: number; warm: boolean };

/**
 * Sorts the stars into a few paths, one for each colour, size and brightness.
 * Each star is a tiny line with round ends, which draws a dot as wide as the
 * line. So a sky is a few dozen elements, not 150, and the page stays small.
 */
function groupStars(stars: Star[], quiet: boolean) {
  const groups = new Map<string, Dots>();
  for (const s of stars) {
    const layer =
      s.twinkle === null ? null : Math.min(TWINKLE_LAYERS - 1, Math.floor((s.twinkle / TWINKLE_SECONDS) * TWINKLE_LAYERS));
    // Each radius to the nearest quarter, and two levels of brightness.
    const width = Math.min(Math.round(s.r * 4) / 2, quiet ? 1.8 : 4);
    // Twinkling stars take their brightness from the animation.
    const opacity = layer === null ? (s.o < 0.55 ? 0.4 : 0.7) : 1;
    const key = `${layer ?? "still"}-${s.warm ? "warm" : "white"}-${width}-${opacity}`;
    const dots = groups.get(key) ?? { key, layer, d: "", width, opacity, warm: s.warm };
    dots.d += `M${s.x} ${s.y}h.01`;
    groups.set(key, dots);
  }
  const all = Array.from(groups.values());
  return {
    still: all.filter((g) => g.layer === null),
    twinkling: Array.from({ length: TWINKLE_LAYERS }, (_, i) => all.filter((g) => g.layer === i)),
  };
}

const SKY = groupStars(STARS, false);
const QUIET_SKY = groupStars(STARS, true);

/**
 * A scatter of small stars, a few of them slowly twinkling. A star behind small
 * text can look like a stray mark, so `quiet` (for bands full of text) makes them
 * fainter and smaller, and `clear` (for heroes) leaves the middle empty.
 */
export function Starfield({ quiet = false, clear = false, className }: { quiet?: boolean; clear?: boolean; className?: string }) {
  const sky = quiet ? QUIET_SKY : SKY;
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0",
        quiet && "opacity-45",
        clear && "[mask-image:radial-gradient(40rem_36rem_at_50%_24rem,transparent_72%,black_100%)]",
        className,
      )}
    >
      <StarLayer dots={sky.still} />
      {/* Each layer fades as one, so a sky runs three animations, not one for every twinkling star. */}
      {sky.twinkling.map((dots, i) => (
        <StarLayer
          key={i}
          dots={dots}
          className="animate-twinkle opacity-55"
          style={{ animationDelay: `-${(((i + 0.5) * TWINKLE_SECONDS) / TWINKLE_LAYERS).toFixed(2)}s` }}
        />
      ))}
    </div>
  );
}

function StarLayer({ dots, className, style }: { dots: Dots[]; className?: string; style?: React.CSSProperties }) {
  return (
    <svg
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMin slice"
      fill="none"
      strokeLinecap="round"
      className={cn("absolute inset-0 size-full", className)}
      style={style}
    >
      {dots.map((g) => (
        <path
          key={g.key}
          d={g.d}
          strokeWidth={g.width}
          opacity={g.opacity === 1 ? undefined : g.opacity}
          className={g.warm ? "stroke-blush-200" : "stroke-white"}
        />
      ))}
    </svg>
  );
}

const ellipse = (rx: number, ry: number) => `M${-rx} 0A${rx} ${ry} 0 1 1 ${rx} 0A${rx} ${ry} 0 1 1 ${-rx} 0Z`;

/**
 * The logo's ring, large, with two faint outer paths and lights travelling
 * along them. Made to sit behind a product window, so the window takes the
 * place the wordmark has in the logo.
 */
export function OrbitRing({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="-800 -380 1600 760"
      className={cn("pointer-events-none absolute overflow-visible", className)}
    >
      <defs>
        <linearGradient id="orbit-band" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="var(--color-brand-500)" />
          <stop offset="0.45" stopColor="var(--color-mist-400)" />
          <stop offset="0.78" stopColor="var(--color-gold-400)" />
          <stop offset="1" stopColor="var(--color-blush-200)" />
        </linearGradient>
      </defs>
      <g transform="rotate(13)">
        <path d={ellipse(790, 330)} fill="none" strokeWidth="1.5" strokeDasharray="2 12" strokeLinecap="round" className="stroke-mist-400/40" />
        {/* Thick at both ends and drawn out thin between, like the logo. */}
        <path d={`${ellipse(742, 262)}${ellipse(690, 244)}`} fill="url(#orbit-band)" fillRule="evenodd" />
        <path d={ellipse(600, 190)} fill="none" strokeWidth="1" className="stroke-white/15" />
        <g className="motion-reduce:hidden">
          <circle r="11" className="fill-spark-500/25" />
          <circle r="4.5" className="fill-spark-500" />
          <animateMotion dur="38s" repeatCount="indefinite" path={ellipse(790, 330)} />
        </g>
        <g className="motion-reduce:hidden">
          <circle r="16" className="fill-white/25" />
          <circle r="6" className="fill-white" />
          <animateMotion dur="24s" begin="-9s" repeatCount="indefinite" path={ellipse(716, 253)} />
        </g>
      </g>
    </svg>
  );
}

/**
 * A planet's edge at sunrise: the dark limb, a thin band of air in the brand
 * and mist colours, and the sun coming up behind it in blush, gold and spark.
 * Put it in a section that clips its overflow.
 *
 * The sun sits exactly on the limb. The planet is a circle of radius 125.4rem,
 * so 31.5rem right of centre its edge has dropped 4.02rem and slopes 14.5°.
 *
 * The bright rim is 4.6rem below the top of this box, so a box of height h puts
 * the rim h − 4.6rem above the section's bottom. Keep text above the rim: its
 * glow and the sun's streak run through anything behind them (see DarkHero).
 */
export function Horizon({ className }: { className?: string }) {
  const sun = "absolute top-[8.62rem] left-[calc(50%+31.5rem)] -translate-x-1/2 -translate-y-1/2 rotate-[14.5deg]";
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-x-0 bottom-0", className)}>
      {/* Air above the limb, and warm light spreading through it. */}
      <div className="absolute top-0 left-1/2 aspect-square w-[260rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,transparent_93.5%,color-mix(in_srgb,var(--color-brand-500)_50%,transparent)_96.4%,color-mix(in_srgb,var(--color-mist-400)_24%,transparent)_97.4%,transparent_100%)]" />
      <div className={cn(sun, "h-[30rem] w-[66rem] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--color-blush-200)_85%,transparent)_0%,color-mix(in_srgb,var(--color-gold-400)_50%,transparent)_16%,color-mix(in_srgb,var(--color-spark-500)_30%,transparent)_42%,transparent_76%)]")} />
      {/* The planet hides everything below its bright rim. */}
      <div className="absolute top-[4.6rem] left-1/2 aspect-square w-[250.8rem] -translate-x-1/2 rounded-full bg-night-950 bg-[linear-gradient(180deg,var(--color-sky-high)_0%,var(--color-night-950)_7%)] shadow-[0_-1px_0_color-mix(in_srgb,var(--color-mist-100)_75%,transparent),0_-3px_10px_color-mix(in_srgb,var(--color-mist-400)_85%,transparent),0_-10px_44px_color-mix(in_srgb,var(--color-brand-500)_80%,transparent)]" />
      {/* The first light: a streak along the rim and the sun's bright point. */}
      <div className={cn(sun, "h-[0.9rem] w-[34rem] bg-[radial-gradient(closest-side,rgb(255_255_255)_0%,color-mix(in_srgb,var(--color-blush-100)_95%,transparent)_22%,color-mix(in_srgb,var(--color-blush-200)_50%,transparent)_55%,transparent_100%)]")} />
      <div className={cn(sun, "size-[8.5rem] bg-[radial-gradient(closest-side,rgb(255_255_255)_0%,color-mix(in_srgb,var(--color-blush-100)_90%,transparent)_12%,color-mix(in_srgb,var(--color-gold-400)_45%,transparent)_34%,transparent_100%)]")} />
    </div>
  );
}

/**
 * The top edge of a dark band: the colour of the section above, cut away in one
 * long shallow curve, so the band rises like a horizon.
 */
export function HorizonEdge({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 56"
      preserveAspectRatio="none"
      className={cn("pointer-events-none absolute inset-x-0 -top-px h-7 w-full sm:h-14", className)}
    >
      <path d="M0 0H1440V56Q720 -44 0 56Z" fill="currentColor" />
    </svg>
  );
}
