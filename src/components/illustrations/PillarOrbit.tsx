"use client";

import Link from "next/link";

import { useShown } from "@/components/motion/useShown";
import { cn } from "@/lib/utils";

/*
 * "One team": the six service pillars in orbit around the team that runs them.
 * Drawn in a 600 × 600 box centred on 0,0. The bubbles are real links (unless
 * `interactive` is off), so the picture doubles as a way in to each service; it
 * holds still apart from the slow rings and the dots riding in, none of which
 * carry information.
 *
 * Everything inside is sized to the drawing (container query units), so the
 * words keep inside their bubbles at any width. The rings turn inside fixed
 * <svg> boxes, so turning never makes the page wider.
 */

/**
 * `icon` is a rendered spot, such as <SpotTarget />: components can't be passed
 * to this client file. `short` is a shorter name, shown when the drawing is
 * phone-sized; the full name stays as the link's name.
 */
export type Pillar = { label: string; short?: string; href: string; icon: React.ReactNode };

const ORBIT = 222; // centre of each bubble, in the 600 box
const CORE = 102; // radius of the core
const BUBBLE = 66; // radius of a bubble
const pct = (v: number) => `${(50 + (v / 600) * 100).toFixed(3)}%`;

/** A name in a bubble. Full names stay small enough for "Development" to clear the ring at any size. */
const NAME = "px-[1cqi] text-center leading-tight font-bold text-[clamp(0.5rem,2.1cqi,0.72rem)]";
/** Short names are a size up: they are only shown when the drawing is small. */
const SHORT_NAME = "px-[1cqi] text-center leading-tight font-bold text-[clamp(0.5rem,2.6cqi,0.72rem)]";

export function PillarOrbit({
  pillars,
  core,
  note,
  label,
  interactive = true,
  className,
}: {
  pillars: Pillar[];
  /** The words in the middle. */
  core: string;
  /** A handwritten line under them. */
  note: string;
  /** The list's accessible name. */
  label?: string;
  /** Off when the services are already listed as links nearby: the bubbles become plain words and the drawing is hidden from screen readers. */
  interactive?: boolean;
  className?: string;
}) {
  const ref = useShown<HTMLDivElement>(0.25);
  const step = 360 / pillars.length;
  return (
    <div
      ref={ref}
      data-hub=""
      aria-hidden={interactive ? undefined : true}
      className={cn("@container relative mx-auto aspect-square w-full max-w-[34rem]", className)}
    >
      {/* Outer ring of stars, turning the other way. Only the group inside turns, never the box. */}
      <svg aria-hidden viewBox="-300 -300 600 600" className="absolute inset-0 size-full">
        <g className="animate-spin-rev [transform-box:fill-box] [transform-origin:center]">
          {Array.from({ length: 36 }, (_, i) => {
            const a = (i * Math.PI) / 18;
            const big = i % 3 === 0;
            return (
              <circle
                key={i}
                cx={(288 * Math.cos(a)).toFixed(1)}
                cy={(288 * Math.sin(a)).toFixed(1)}
                r={big ? 4.5 : 2.5}
                className={big ? "fill-gold-400" : "fill-mist-300"}
              />
            );
          })}
        </g>
      </svg>

      {/* The orbit itself, dashed, turning slowly. */}
      <svg aria-hidden viewBox="-300 -300 600 600" className="absolute inset-0 size-full">
        <g className="animate-spin-slow [transform-box:fill-box] [transform-origin:center]">
          <circle r={ORBIT} fill="none" strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round" className="stroke-mist-400" />
        </g>
      </svg>

      {/* Connectors, with dots riding in to the core. */}
      <svg aria-hidden viewBox="-300 -300 600 600" className="absolute inset-0 size-full overflow-visible">
        {pillars.map((p, i) => (
          <g key={p.href} transform={`rotate(${i * step})`}>
            <line
              x1="0"
              y1={-(CORE + 6)}
              x2="0"
              y2={-(ORBIT - BUBBLE - 6)}
              strokeWidth="3"
              strokeDasharray="6 10"
              strokeLinecap="round"
              className={cn("animate-dash-flow [animation-direction:reverse]", i % 2 ? "stroke-gold-400" : "stroke-brand-400")}
            />
            <circle
              r="5.5"
              className="animate-hub-travel fill-spark-500 motion-reduce:hidden"
              style={
                {
                  "--from": `${ORBIT - BUBBLE - 6}px`,
                  "--to": `${CORE + 8}px`,
                  animationDelay: `${-(i * 0.5)}s`,
                } as React.CSSProperties
              }
            />
          </g>
        ))}
      </svg>

      {/* The core. */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ width: `${((CORE * 2) / 600) * 100}%`, aspectRatio: "1" }}
      >
        <span aria-hidden className="animate-ping-soft absolute inset-0 rounded-full bg-brand-500/50" />
        <div
          data-bloom=""
          className="relative grid size-full place-items-center content-center gap-1.5 rounded-full border-[3px] border-night-950 bg-brand-600 px-3 text-center text-white shadow-[5px_6px_0_var(--color-night-950)]"
        >
          <span className="font-display text-[clamp(0.75rem,4.2cqi,1.45rem)] leading-none font-bold">{core}</span>
          {/* gold-200 on brand-600 is 4.7:1, readable at any size. */}
          <span className="font-hand text-[clamp(0.75rem,3.4cqi,1.2rem)] leading-tight font-bold text-gold-200">{note}</span>
        </div>
      </div>

      {/* The pillars, blooming in one by one. */}
      <ul aria-label={label}>
        {pillars.map((p, i) => {
          const a = ((i * step - 90) * Math.PI) / 180;
          const bubble =
            "relative grid size-full place-items-center content-center gap-0.5 rounded-full border-[3px] border-night-950 bg-white text-night-950 shadow-[3px_4px_0_var(--color-night-950)] [--spot-tile:var(--color-white)]";
          const inside = (
            <>
              <span aria-hidden className="size-[8cqi] [&_svg]:size-full">
                {p.icon}
              </span>
              {p.short ? (
                <>
                  {/* On a small drawing the full name is kept for screen readers only. */}
                  <span className={cn(NAME, "@max-[25rem]:sr-only")}>{p.label}</span>
                  <span aria-hidden className={cn(SHORT_NAME, "hidden @max-[25rem]:block")}>
                    {p.short}
                  </span>
                </>
              ) : (
                <span className={NAME}>{p.label}</span>
              )}
            </>
          );
          return (
            <li
              key={p.href}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{
                left: pct(ORBIT * Math.cos(a)),
                top: pct(ORBIT * Math.sin(a)),
                width: `${((BUBBLE * 2) / 600) * 100}%`,
                aspectRatio: "1",
              }}
            >
              <div data-bloom="" className="size-full" style={{ "--delay": `${(0.25 + i * 0.08).toFixed(2)}s` } as React.CSSProperties}>
                {interactive ? (
                  <Link
                    href={p.href}
                    className={cn(
                      bubble,
                      "transition-transform outline-none hover:-translate-y-1 focus-visible:ring-[4px] focus-visible:ring-gold-400",
                    )}
                  >
                    {inside}
                  </Link>
                ) : (
                  <span className={bubble}>{inside}</span>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
