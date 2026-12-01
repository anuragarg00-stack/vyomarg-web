import { ArrowRight } from "lucide-react";
import Link from "next/link";

import type { SpotIcon } from "@/components/illustrations/spots";
import { Rise } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { Eyebrow, EyebrowSpot } from "./primitives";

const BACKGROUND = {
  ice: "bg-gradient-to-b from-ice-100 to-background",
  clay: "bg-gradient-to-b from-clay-50 to-background",
  peach: "bg-gradient-to-b from-peach-50 to-background",
} as const;

type HeroTone = keyof typeof BACKGROUND;

/** The opening of every light inner page, centred or split. */
export function PageHero({
  eyebrow,
  eyebrowIcon,
  title,
  lead,
  primary = { label: "Start free", href: "/signup" },
  secondary,
  layout = "center",
  tone = "ice",
  visual,
  children,
}: {
  eyebrow?: string;
  eyebrowIcon?: SpotIcon;
  title: React.ReactNode;
  lead?: React.ReactNode;
  primary?: { label: string; href: string } | null;
  secondary?: { label: string; href: string };
  layout?: "center" | "split";
  tone?: HeroTone;
  visual?: React.ReactNode;
  children?: React.ReactNode;
}) {
  const centred = layout === "center";
  const text = (
    <>
      {eyebrow && (
        <Rise y={12}>
          <Eyebrow tone={tone === "ice" ? "light" : tone} icon={eyebrowIcon && <EyebrowSpot icon={eyebrowIcon} />}>
            {eyebrow}
          </Eyebrow>
        </Rise>
      )}
      <Rise fade={false}>
        <h1 className={cn("mt-5 font-display font-bold text-prussian-950", centred ? "text-display-1" : "text-display-2")}>
          {title}
        </h1>
      </Rise>
      {lead && (
        <Rise delay={0.1}>
          <p className={cn("mt-6 text-lead text-prussian-600", centred && "mx-auto max-w-2xl")}>{lead}</p>
        </Rise>
      )}
      {(primary || secondary) && (
        <Rise delay={0.15}>
          <div className={cn("mt-9 flex flex-col gap-3 sm:flex-row sm:items-center", centred && "justify-center")}>
            {primary && (
              <Button asChild size="lg">
                <Link href={primary.href}>
                  {primary.label} <ArrowRight aria-hidden />
                </Link>
              </Button>
            )}
            {secondary && (
              <Button asChild size="lg" variant="outline">
                <Link href={secondary.href}>{secondary.label}</Link>
              </Button>
            )}
          </div>
        </Rise>
      )}
      {children}
    </>
  );

  return (
    <section className={cn("relative overflow-hidden pt-32 pb-12 sm:pt-36 sm:pb-16 lg:pt-44", BACKGROUND[tone])}>
      <div className="container-site relative">
        {centred ? (
          <>
            <div className="mx-auto max-w-4xl text-center">{text}</div>
            {visual && (
              <Rise fade={false} y={40} className="mx-auto mt-14 max-w-5xl sm:mt-16">
                {visual}
              </Rise>
            )}
          </>
        ) : (
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
            <div>{text}</div>
            {visual && (
              <Rise fade={false} y={32}>
                {visual}
              </Rise>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
