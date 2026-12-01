import { cn } from "@/lib/utils";

/*
 * The night sky behind the dark bands, built from the brand's own idea: vyoma
 * (sky) and marg (path). Everything here is decorative, so it is hidden from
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

/**
 * A scatter of small stars, a few of them slowly twinkling. A star behind small
 * text can look like a stray mark, so `quiet` (for bands full of text) makes them
 * fainter and smaller, and `clear` (for heroes) leaves the middle empty.
 */
export function Starfield({ quiet = false, clear = false, className }: { quiet?: boolean; clear?: boolean; className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMin slice"
      className={cn(
        "pointer-events-none absolute inset-0 size-full",
        quiet && "opacity-45",
        clear && "[mask-image:radial-gradient(40rem_36rem_at_50%_24rem,transparent_72%,black_100%)]",
        className,
      )}
    >
      {STARS.map((s, i) => (
        <circle
          key={i}
          cx={s.x}
          cy={s.y}
          r={quiet ? Math.min(s.r, 0.9) : s.r}
          className={cn(s.warm ? "fill-peach-200" : "fill-white", s.twinkle !== null && "animate-twinkle")}
          style={s.twinkle === null ? { opacity: s.o } : { opacity: s.o, animationDelay: `-${s.twinkle}s` }}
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
          <stop offset="0" stopColor="var(--color-royal-500)" />
          <stop offset="0.45" stopColor="var(--color-ice-400)" />
          <stop offset="0.78" stopColor="var(--color-clay-400)" />
          <stop offset="1" stopColor="var(--color-peach-200)" />
        </linearGradient>
      </defs>
      <g transform="rotate(13)">
        <path d={ellipse(790, 330)} fill="none" strokeWidth="1.5" strokeDasharray="2 12" strokeLinecap="round" className="stroke-ice-400/40" />
        {/* Thick at both ends and drawn out thin between, like the logo. */}
        <path d={`${ellipse(742, 262)}${ellipse(690, 244)}`} fill="url(#orbit-band)" fillRule="evenodd" />
        <path d={ellipse(600, 190)} fill="none" strokeWidth="1" className="stroke-white/15" />
        <g className="motion-reduce:hidden">
          <circle r="11" className="fill-flare-500/25" />
          <circle r="4.5" className="fill-flare-500" />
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
 * A planet's edge at sunrise: the dark limb, a thin band of Royal Blue and
 * Baby Blue air, and the sun coming up behind it in Peach, Clay and Fuchsia.
 * Put it in a section that clips its overflow.
 *
 * The sun sits exactly on the limb. The planet is a circle of radius 125.4rem,
 * so 31.5rem right of centre its edge has dropped 4.02rem and slopes 14.5°.
 */
export function Horizon({ className }: { className?: string }) {
  const sun = "absolute top-[8.62rem] left-[calc(50%+31.5rem)] -translate-x-1/2 -translate-y-1/2 rotate-[14.5deg]";
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-x-0 bottom-0", className)}>
      {/* Air above the limb, and warm light spreading through it. */}
      <div className="absolute top-0 left-1/2 aspect-square w-[260rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,transparent_93.5%,rgb(54_111_225/0.5)_96.4%,rgb(149_179_239/0.24)_97.4%,transparent_100%)]" />
      <div className={cn(sun, "h-[30rem] w-[66rem] bg-[radial-gradient(closest-side,rgb(255_208_189/0.85)_0%,rgb(229_183_105/0.5)_16%,rgb(255_50_77/0.3)_42%,transparent_76%)]")} />
      {/* The planet hides everything below its bright rim. */}
      <div className="absolute top-[4.6rem] left-1/2 aspect-square w-[250.8rem] -translate-x-1/2 rounded-full bg-prussian-950 bg-[linear-gradient(180deg,#0a1a5c_0%,var(--color-prussian-950)_7%)] shadow-[0_-1px_0_rgb(237_242_252/0.75),0_-3px_10px_rgb(149_179_239/0.85),0_-10px_44px_rgb(54_111_225/0.8)]" />
      {/* The first light: a streak along the rim and the sun's bright point. */}
      <div className={cn(sun, "h-[0.9rem] w-[34rem] bg-[radial-gradient(closest-side,rgb(255_255_255)_0%,rgb(255_231_221/0.95)_22%,rgb(255_208_189/0.5)_55%,transparent_100%)]")} />
      <div className={cn(sun, "size-[8.5rem] bg-[radial-gradient(closest-side,rgb(255_255_255)_0%,rgb(255_231_221/0.9)_12%,rgb(229_183_105/0.45)_34%,transparent_100%)]")} />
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
