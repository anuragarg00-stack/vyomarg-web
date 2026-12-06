"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";

import { HorizonEdge, Starfield } from "@/components/illustrations/Sky";
import {
  SpotFlag,
  SpotGauge,
  SpotPhone,
  SpotTelescope,
  SpotUnlock,
  type SpotIcon,
} from "@/components/illustrations/spots";
import { Emph, HandNote, Swoosh } from "@/components/motion/Doodles";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/*
 * One lead, followed along a curving path from a search to a call. A light travels the line and each stop lights up as it passes.
 */

type Stop = {
  step: string;
  title: string;
  body: string;
  icon: SpotIcon;
  /** Point on the 1000 × 220 drawing. */
  x: number;
  y: number;
  ring: string;
  glow: string;
};

const STOPS: Stop[] = [
  {
    step: "Search",
    title: "Narrow the list",
    body: "Search by name, city or industry, then add filters. It's free.",
    icon: SpotTelescope,
    x: 100,
    y: 150,
    ring: "border-brand-400",
    glow: "bg-brand-400",
  },
  {
    step: "Score",
    title: "Rank by what you sell",
    body: "Sort by the score that fits, and start at the top.",
    icon: SpotGauge,
    x: 300,
    y: 70,
    ring: "border-mist-400",
    glow: "bg-mist-400",
  },
  {
    step: "Unlock",
    title: "Get the contact details",
    body: "See what the record costs, then confirm.",
    icon: SpotUnlock,
    x: 500,
    y: 150,
    ring: "border-gold-400",
    glow: "bg-gold-400",
  },
  {
    step: "Call",
    title: "Start the conversation",
    body: "Copy the number to call from your own phone, or export your list.",
    icon: SpotPhone,
    x: 700,
    y: 70,
    ring: "border-blush-200",
    glow: "bg-blush-200",
  },
  {
    step: "Report",
    title: "Say how it went",
    body: "Flag a number that doesn't work, or tell our data team.",
    icon: SpotFlag,
    x: 900,
    y: 150,
    ring: "border-spark-500",
    glow: "bg-spark-500",
  },
];

const ROUTE = "M100 150C170 150 230 70 300 70S430 150 500 150S630 70 700 70S830 150 900 150";
/** One run, each time the drawing comes into view. Under 5 seconds, so the cards don't keep changing. */
const DURATION = 4500;

function useRoute() {
  const mapRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const progressRef = useRef<SVGPathElement>(null);
  const lightRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const map = mapRef.current;
    const path = pathRef.current;
    const progress = progressRef.current;
    const light = lightRef.current;
    if (!map || !path || !progress || !light) return;

    const length = path.getTotalLength();
    progress.style.strokeDasharray = `${length}`;
    const stops = Array.from(map.querySelectorAll<HTMLElement>("[data-stop]"));
    const cards = Array.from(map.closest("section")?.querySelectorAll<HTMLElement>("[data-stop-card]") ?? []);

    const set = (t: number) => {
      const p = path.getPointAtLength(t * length);
      light.setAttribute("transform", `translate(${p.x} ${p.y})`);
      progress.style.strokeDashoffset = `${length * (1 - t)}`;
      STOPS.forEach((s, i) => {
        const lit = p.x >= s.x - 3;
        stops[i]?.toggleAttribute("data-lit", lit);
        cards[i]?.toggleAttribute("data-lit", lit);
      });
    };

    // Less motion: show the finished path, and don't animate it.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      set(1);
      return;
    }

    set(0);
    let raf = 0;
    let start: number | null = null;
    const frame = (now: number) => {
      start ??= now;
      const t = Math.min((now - start) / DURATION, 1);
      set(t);
      if (t < 1) raf = requestAnimationFrame(frame);
    };
    // Runs only while the drawing is on screen.
    const io = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(raf);
        if (!entry?.isIntersecting) return;
        start = null;
        raf = requestAnimationFrame(frame);
      },
      { threshold: 0.25 },
    );
    io.observe(map);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return { mapRef, pathRef, progressRef, lightRef };
}

export function PathRoute({
  edgeClassName = "text-background",
  link = { label: "See how it works", href: "/product" },
}: {
  /** The text colour class that matches the section above. */
  edgeClassName?: string;
  link?: { label: string; href: string } | null;
}) {
  const { mapRef, pathRef, progressRef, lightRef } = useRoute();

  return (
    <section aria-labelledby="path-heading" className="relative isolate overflow-hidden bg-night-950 text-white">
      <HorizonEdge className={edgeClassName} />
      <Starfield quiet className="-z-10" />
      <div aria-hidden className="bg-glow pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-2/3 opacity-70" />
      <div className="section-y container-site">
        <Reveal className="flex flex-col items-start gap-4">
          <HandNote tone="dark">start to finish</HandNote>
          <h2 id="path-heading" className="max-w-3xl font-display text-display-2 font-bold">
            {"From a long list "}
            <Emph tone="dark" underline={false}>
              to <Swoosh>a first call.</Swoosh>
            </Emph>
          </h2>
          <p className="max-w-2xl text-lead text-white/80">
            Five steps, and only unlocking uses credits. Exporting a locked record unlocks it too.
          </p>
        </Reveal>

        {/* The drawing: tablet and desktop only. */}
        <div ref={mapRef} aria-hidden className="relative mt-14 hidden aspect-[1000/220] md:block">
          <svg viewBox="0 0 1000 220" className="absolute inset-0 size-full overflow-visible">
            <path ref={pathRef} d={ROUTE} fill="none" strokeWidth="10" strokeLinecap="round" className="stroke-white/10" />
            <path d={ROUTE} fill="none" strokeWidth="2" strokeDasharray="2 14" strokeLinecap="round" className="stroke-white/35" />
            <path ref={progressRef} d={ROUTE} fill="none" strokeWidth="10" strokeLinecap="round" className="stroke-gold-400" />
            <g ref={lightRef} transform="translate(100 150)">
              <circle r="20" className="fill-spark-500/30" />
              <circle r="10" strokeWidth="5" className="fill-white stroke-spark-500" />
            </g>
          </svg>
          {STOPS.map(({ icon: Icon, ...s }) => (
            <div
              key={s.step}
              data-stop=""
              className="group absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${s.x / 10}%`, top: `${(s.y / 220) * 100}%` }}
            >
              <span className={cn("absolute inset-0 rounded-full opacity-0 group-data-[lit]:animate-ping-soft motion-reduce:hidden", s.glow)} />
              <span
                className={cn(
                  "relative grid size-[4.5rem] scale-90 place-items-center rounded-full border-[5px] bg-white p-3 opacity-40 grayscale transition-[transform,opacity,filter] duration-500 [--spot-tile:var(--color-white)] group-data-[lit]:scale-100 group-data-[lit]:opacity-100 group-data-[lit]:grayscale-0 lg:size-20",
                  s.ring,
                )}
              >
                <Icon className="size-full" />
              </span>
            </div>
          ))}
        </div>

        <ol className="relative mt-12 grid gap-8 md:mt-8 md:grid-cols-5 md:gap-3">
          {/* The phone version of the path: a dashed rail behind the icons. */}
          <li aria-hidden className="absolute top-8 bottom-8 left-8 border-l-2 border-dashed border-white/30 md:hidden" />
          {STOPS.map(({ icon: Icon, ...s }, i) => (
            <li
              key={s.step}
              data-stop-card=""
              className="relative grid grid-cols-[4rem_minmax(0,1fr)] items-start gap-4 transition-opacity duration-500 md:block md:px-2 md:text-center md:opacity-70 md:data-[lit]:opacity-100"
            >
              <span
                aria-hidden
                className={cn(
                  "relative grid size-16 place-items-center rounded-full border-4 bg-white p-2.5 [--spot-tile:var(--color-white)] md:hidden",
                  s.ring,
                )}
              >
                <Icon className="size-full" />
              </span>
              <div>
                <p className="text-sm font-semibold text-gold-300">
                  {i + 1}. {s.step}
                </p>
                <h3 className="mt-1 font-display text-[1.1875rem] leading-tight font-bold">{s.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-white/80">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>

        {link && (
          <div className="mt-12 flex md:justify-center">
            <Button asChild size="lg" variant="inverse">
              <Link href={link.href}>
                {link.label} <ArrowRight aria-hidden />
              </Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
