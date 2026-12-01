import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { SpotTile } from "@/components/illustrations/spots";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { features } from "@/lib/content/features";
import type { Feature } from "@/lib/content/types";
import { cn } from "@/lib/utils";

function FeatureCard({ feature }: { feature: Feature }) {
  return (
    <Link
      href={`/features/${feature.slug}`}
      className="group flex h-full flex-col rounded-3xl border border-ice-200 bg-white p-6 transition-[transform,box-shadow,border-color] duration-300 outline-none hover:-translate-y-1 hover:border-ice-300 hover:shadow-card focus-visible:ring-[3px] focus-visible:ring-ring/60 motion-reduce:hover:translate-y-0"
    >
      <span className="flex items-start justify-between">
        <SpotTile icon={feature.icon} size="lg" tone={feature.tone} />
        <ArrowUpRight className="size-5 text-prussian-300 transition-colors group-hover:text-royal-600" aria-hidden />
      </span>
      <h3 className="mt-5 font-display text-xl font-bold text-prussian-950">{feature.name}</h3>
      <p className="mt-2 text-[0.9375rem] leading-relaxed text-prussian-600">{feature.short}</p>
    </Link>
  );
}

/** Feature cards: all of them, or the ones named, in that order. */
export function FeatureCards({ slugs, className }: { slugs?: string[]; className?: string }) {
  const items = slugs ? slugs.flatMap((slug) => features.find((f) => f.slug === slug) ?? []) : features;
  return (
    <Stagger className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-3", className)}>
      {items.map((f) => (
        <StaggerItem key={f.slug}>
          <FeatureCard feature={f} />
        </StaggerItem>
      ))}
    </Stagger>
  );
}
