"use client";

import {
  Columns3,
  Eye,
  FileSpreadsheet,
  Flag,
  Gauge,
  Infinity as InfinityIcon,
  MapPin,
  Pause,
  Play,
  Receipt,
  Search,
  Tags,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";

/*
 * Where other sites put customer logos. We have none that are approved for
 * use, so the strip shows things anyone can check in the product.
 */
const FACTS: { icon: LucideIcon; label: string }[] = [
  { icon: Search, label: "Search by company, contact name, phone, city or industry" },
  { icon: MapPin, label: "Filter by state, city and industry" },
  { icon: Tags, label: "Seven company types" },
  { icon: Gauge, label: "Four scores, from 0 to 100" },
  { icon: Eye, label: "Open any record for free" },
  { icon: Receipt, label: "See the cost before you unlock" },
  { icon: FileSpreadsheet, label: "Excel and CSV exports" },
  { icon: Flag, label: "Flag numbers that don't work" },
  { icon: Columns3, label: "Choose which columns you see" },
  { icon: InfinityIcon, label: "Credits don't expire" },
];

/** One pass of the facts. The hidden copy only makes the loop seamless, so it goes when the strip holds still. */
function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className={cn("flex shrink-0 items-center gap-3 pr-3", hidden && "motion-reduce:hidden")}>
      {FACTS.map(({ icon: Icon, label }) => (
        <li
          key={label}
          className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium whitespace-nowrap"
        >
          <Icon className="size-4 text-gold-300" aria-hidden />
          {label}
        </li>
      ))}
    </ul>
  );
}

/**
 * A drifting row of product facts between the hero and the page. It pauses on
 * hover, and its button stops it for touch and keyboard users too.
 */
export function FactStrip() {
  const [paused, setPaused] = useState(false);
  return (
    <section
      aria-labelledby="facts-heading"
      className="relative z-10 border-y-[3px] border-gold-400 bg-gradient-to-r from-night-950 via-brand-800 to-night-950 py-7 text-white sm:py-8"
    >
      <div className="container-site flex flex-wrap items-center justify-center gap-x-4 gap-y-3">
        <h2 id="facts-heading" className="text-center text-base font-semibold sm:text-lg">
          What you get with every account
        </h2>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play the moving list" : "Pause the moving list"}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white/90 transition-colors outline-none hover:border-white/30 hover:bg-white/15 focus-visible:ring-[3px] focus-visible:ring-white/40 motion-reduce:hidden"
        >
          {paused ? <Play className="size-3.5" aria-hidden /> : <Pause className="size-3.5" aria-hidden />}
          {paused ? "Play" : "Pause"}
        </button>
      </div>
      <div className="mask-fade-x mt-5 flex overflow-hidden motion-reduce:overflow-x-auto">
        <div
          className={cn(
            "animate-marquee flex w-max [--marquee-duration:60s] hover:[animation-play-state:paused]",
            paused && "[animation-play-state:paused]",
          )}
        >
          <Row />
          <Row hidden />
        </div>
      </div>
    </section>
  );
}
