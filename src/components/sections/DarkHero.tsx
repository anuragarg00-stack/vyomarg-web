import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Horizon, Starfield } from "@/components/illustrations/Sky";
import type { SpotIcon } from "@/components/illustrations/spots";
import { Rise } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { Eyebrow, EyebrowSpot } from "./primitives";

/**
 * The night-sky hero for the main pages. Add its route to
 * DARK_HERO_ROUTES in lib/site.ts so the header starts in its light colours.
 *
 * The planet's bright rim sits --rim above the bottom of the hero, and the
 * content always ends a little above it (the bottom padding is --rim plus a
 * gap), so the rim and the sunrise pass under the last row, never behind text,
 * whatever the hero holds. Horizon draws its rim 4.6rem below the top of its box.
 */
export function DarkHero({
  eyebrow,
  eyebrowIcon,
  title,
  lead,
  primary = { label: "Book a Free Growth Audit", href: "/growth-audit" },
  secondary,
  children,
  className,
}: {
  eyebrow: string;
  eyebrowIcon?: SpotIcon;
  title: React.ReactNode;
  lead: React.ReactNode;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  /** A picture or panel below the buttons. */
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <section className="bg-deep relative isolate overflow-hidden text-white [--rim:5rem] sm:[--rim:7rem] lg:[--rim:9rem]">
      <Starfield clear className="-z-20" />
<<<<<<< HEAD
      <div
        className={cn(
          "container-site relative pt-32 pb-[calc(var(--rim)_+_2rem)] text-center sm:pt-36 sm:pb-[calc(var(--rim)_+_3rem)] lg:pt-44",
          className,
        )}
      >
=======
      <div className={cn("container-site relative pt-32 pb-16 text-center sm:pt-36 sm:pb-24 lg:pt-44", className)}>
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
        <Rise y={12}>
          <Eyebrow tone="dark" icon={eyebrowIcon && <EyebrowSpot icon={eyebrowIcon} />}>
            {eyebrow}
          </Eyebrow>
        </Rise>
        <Rise fade={false}>
          <h1 className="mx-auto mt-6 max-w-4xl font-display text-display-1 font-bold">{title}</h1>
        </Rise>
        <Rise delay={0.1}>
          <p className="mx-auto mt-7 max-w-2xl text-lead text-white/85">{lead}</p>
        </Rise>
        <Rise delay={0.15}>
          <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            {/* A plain link to a place on this page moves keyboard focus there too. */}
            <Button asChild size="lg" variant="gold">
              {primary.href.startsWith("#") ? (
                <a href={primary.href}>
                  {primary.label} <ArrowRight aria-hidden />
                </a>
              ) : (
                <Link href={primary.href}>
                  {primary.label} <ArrowRight aria-hidden />
                </Link>
              )}
            </Button>
            {/* A plain link to a place on this page moves keyboard focus there too. */}
            {secondary && (
              <Button asChild size="lg" variant="glass">
                {secondary.href.startsWith("#") ? (
                  <a href={secondary.href}>{secondary.label}</a>
                ) : (
                  <Link href={secondary.href}>{secondary.label}</Link>
                )}
              </Button>
            )}
          </div>
        </Rise>
        {children && (
          <Rise fade={false} y={40} className="mx-auto mt-14 max-w-5xl text-left sm:mt-16">
            {children}
          </Rise>
        )}
      </div>
      {/* Last, so the planet can't cover the screen before the content above arrives. Behind everything, after the stars. */}
<<<<<<< HEAD
      <Horizon className="-z-20 h-[calc(var(--rim)_+_4.6rem)]" />
=======
      <Horizon className="-z-20 h-[18rem] sm:h-[24rem]" />
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
    </section>
  );
}
