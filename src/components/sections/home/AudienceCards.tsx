import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { SpotTile, type SpotTone } from "@/components/illustrations/spots";
import { Emph } from "@/components/motion/Doodles";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/sections/primitives";
import { solutions } from "@/lib/content/solutions";
import { cn } from "@/lib/utils";

/** One full-colour card for each audience. Text colours are paired with each fill for contrast. */
const CARDS: { card: string; text: string; tile: SpotTone; tilt: string }[] = [
  { card: "bg-prussian-950 text-white", text: "text-white/85", tile: "ice", tilt: "-rotate-6" },
  { card: "bg-clay-400 text-prussian-950", text: "text-prussian-900", tile: "white", tilt: "rotate-3" },
  { card: "bg-royal-600 text-white", text: "text-white/90", tile: "clay", tilt: "-rotate-3" },
  { card: "bg-peach-200 text-prussian-950", text: "text-prussian-900", tile: "white", tilt: "rotate-6" },
  { card: "bg-ice-400 text-prussian-950", text: "text-prussian-950", tile: "white", tilt: "-rotate-3" },
];

export function AudienceCards() {
  return (
    <section aria-labelledby="audience-heading" className="section-y overflow-hidden bg-white">
      <div className="container-site">
        <SectionHeading
          id="audience-heading"
          eyebrow="Who it's for"
          note="what do you sell?"
          title={
            <>
              Made for <Emph>your kind of sale</Emph>
            </>
          }
          lead="Choose what fits best to see which filters and scores to use."
        />
        <Stagger className="mt-12 sm:mt-16">
          <ul className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-6 lg:overflow-visible lg:px-0 lg:pb-0">
            {solutions.map((s, i) => {
              const style = CARDS[i % CARDS.length]!;
              return (
                <li
                  key={s.slug}
                  // Three cards, then two wider ones.
                  className={cn("w-[80%] shrink-0 snap-start xs:w-[60%] sm:w-[45%] lg:w-auto", i < 3 ? "lg:col-span-2" : "lg:col-span-3")}
                >
                  <StaggerItem className="h-full">
                    <Link
                      href={`/solutions/${s.slug}`}
                      className={cn(
                        "group relative flex h-full min-h-72 flex-col overflow-hidden rounded-3xl p-7 outline-none focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-offset-2",
                        style.card,
                      )}
                    >
                      {/* The tile bobs gently, and straightens up on hover. */}
                      <span aria-hidden className="animate-bob self-end" style={{ animationDelay: `${-i}s` }}>
                        <SpotTile
                          icon={s.icon}
                          size="xl"
                          tone={style.tile}
                          className={cn(
                            "size-24 border-[3px] border-prussian-950 shadow-[4px_5px_0_var(--color-prussian-950)] transition-transform duration-500 group-hover:rotate-0 motion-reduce:transition-none",
                            i === 0 && "shadow-[4px_5px_0_var(--color-royal-500)]",
                            style.tilt,
                          )}
                        />
                      </span>
                      <h3 className="mt-auto pt-8 font-display text-display-4 font-bold">{s.name}</h3>
                      <p className={cn("mt-2 text-[0.9375rem] leading-relaxed", style.text)}>{s.short}</p>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold">
                        See how
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                      </span>
                    </Link>
                  </StaggerItem>
                </li>
              );
            })}
          </ul>
        </Stagger>
      </div>
    </section>
  );
}
