"use client";

import { Lock } from "lucide-react";

import {
  SpotBuildings,
  SpotFactory,
  SpotGauge,
  SpotIdLock,
  SpotMail,
  SpotPerson,
  SpotPhone,
  SpotPin,
  SpotStore,
  type SpotIcon,
} from "@/components/illustrations/spots";
import { useShown } from "@/components/motion/useShown";
import { cn } from "@/lib/utils";

/*
 * "One record": the record in the middle and what it holds in orbit around it.
 * White bubbles are free to see; gold ones, with a lock, open when the record is
 * unlocked. Little dots ride the connectors in to the record. Drawn in a
 * 600 × 600 box centred on 0,0; the bubbles are HTML so their labels stay crisp.
 */

type Part = { label: string; icon: SpotIcon; locked: boolean; tilt: string };

const PARTS: Part[] = [
  { label: "Scores", icon: SpotGauge, locked: false, tilt: "5deg" },
  { label: "Phones", icon: SpotPhone, locked: true, tilt: "-5deg" },
  { label: "Emails", icon: SpotMail, locked: true, tilt: "4deg" },
  { label: "Person", icon: SpotPerson, locked: true, tilt: "-6deg" },
  { label: "Address", icon: SpotPin, locked: true, tilt: "5deg" },
  { label: "Place", icon: SpotBuildings, locked: false, tilt: "-4deg" },
  { label: "Industry", icon: SpotFactory, locked: false, tilt: "6deg" },
  { label: "Type", icon: SpotStore, locked: false, tilt: "-5deg" },
];

const ORBIT = 228; // centre of each bubble, in the 600 box
const CORE = 98; // radius of the record in the middle
const BUBBLE = 62; // radius of a bubble
const pct = (v: number) => `${(50 + (v / 600) * 100).toFixed(3)}%`;

export function RecordHub({ className }: { className?: string }) {
  const ref = useShown<HTMLDivElement>(0.25);
  return (
    <div
      ref={ref}
      data-hub=""
      role="img"
      aria-label="One company record. Free to see: its four scores, type, industry and place. Revealed when you unlock it: phone numbers, emails, a contact name and an address, where we have them."
      className={cn("relative mx-auto aspect-square w-full max-w-[34rem]", className)}
    >
      {/* Outer ring of stars, turning the other way. */}
      <svg aria-hidden viewBox="-300 -300 600 600" className="animate-spin-rev absolute inset-0 size-full overflow-visible">
        {Array.from({ length: 36 }, (_, i) => {
          const a = (i * Math.PI) / 18;
          const big = i % 3 === 0;
          return (
            <circle
              key={i}
              cx={(288 * Math.cos(a)).toFixed(1)}
              cy={(288 * Math.sin(a)).toFixed(1)}
              r={big ? 4.5 : 2.5}
              className={big ? "fill-clay-400" : "fill-ice-300"}
            />
          );
        })}
      </svg>

      {/* The orbit itself, dashed, turning slowly. */}
      <svg aria-hidden viewBox="-300 -300 600 600" className="animate-spin-slow absolute inset-0 size-full overflow-visible">
        <circle r={ORBIT} fill="none" strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round" className="stroke-ice-500" />
      </svg>

      {/* Connectors with marching dashes, and dots riding them in to the record. */}
      <svg aria-hidden viewBox="-300 -300 600 600" className="absolute inset-0 size-full overflow-visible">
        {PARTS.map((part, i) => (
          <g key={part.label} transform={`rotate(${i * 45})`}>
            <line
              x1="0"
              y1={-(CORE + 6)}
              x2="0"
              y2={-(ORBIT - BUBBLE - 6)}
              strokeWidth="3"
              strokeDasharray="6 10"
              strokeLinecap="round"
              className={cn("animate-dash-flow [animation-direction:reverse]", part.locked ? "stroke-clay-500" : "stroke-royal-400")}
            />
            <circle
              r="5.5"
              className="animate-hub-travel fill-flare-500 motion-reduce:hidden"
              style={
                {
                  "--from": `${ORBIT - BUBBLE - 6}px`,
                  "--to": `${CORE + 8}px`,
                  animationDelay: `${-(i * 0.4)}s`,
                } as React.CSSProperties
              }
            />
          </g>
        ))}
      </svg>

      {/* The record. */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ width: `${((CORE * 2) / 600) * 100}%`, aspectRatio: "1" }}
      >
        <span aria-hidden className="animate-ping-soft absolute inset-0 rounded-full bg-royal-500/50" />
        <div
          data-bloom=""
          className="relative grid size-full place-items-center content-center gap-1 rounded-full border-[3px] border-prussian-950 bg-royal-600 text-center text-white shadow-[5px_6px_0_var(--color-prussian-950)]"
        >
          <span className="grid size-11 place-items-center rounded-2xl bg-white p-1 [--spot-tile:var(--color-white)] sm:size-14">
            <SpotIdLock className="size-full" />
          </span>
          <span className="font-display text-[clamp(0.8rem,2.6vw,1.15rem)] leading-none font-bold">One record</span>
          <span className="font-hand text-[clamp(0.9rem,2.6vw,1.25rem)] leading-none font-bold text-clay-300">one price</span>
        </div>
      </div>

      {/* What it holds: the bubbles bloom in one by one, then bob. */}
      {PARTS.map((part, i) => {
        const a = ((i * 45 - 90) * Math.PI) / 180;
        const Icon = part.icon;
        return (
          <div
            key={part.label}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{
              left: pct(ORBIT * Math.cos(a)),
              top: pct(ORBIT * Math.sin(a)),
              width: `${((BUBBLE * 2) / 600) * 100}%`,
              aspectRatio: "1",
            }}
          >
            <div
              data-bloom=""
              className="size-full"
              style={{ "--delay": `${(0.25 + i * 0.08).toFixed(2)}s` } as React.CSSProperties}
            >
              <div
                className={cn(
                  "animate-bob relative grid size-full place-items-center content-center gap-0.5 rounded-full border-[3px] border-prussian-950 text-prussian-950 shadow-[3px_4px_0_var(--color-prussian-950)]",
                  part.locked
                    ? "bg-clay-300 [--spot-m:var(--color-white)] [--spot-tile:var(--color-clay-300)]"
                    : "bg-white [--spot-tile:var(--color-white)]",
                )}
                style={{ "--bob-r": part.tilt, animationDelay: `${-i * 0.6}s` } as React.CSSProperties}
              >
                {part.locked && (
                  <span className="absolute -top-1 -right-1 grid size-6 place-items-center rounded-full border-2 border-prussian-950 bg-white sm:size-7">
                    <Lock className="size-3 sm:size-3.5" strokeWidth={2.6} />
                  </span>
                )}
                <Icon className="size-8 sm:size-11" />
                <span className="text-[0.56rem] leading-none font-bold sm:text-[0.72rem]">{part.label}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
