import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { SpotQuestion, SpotSearch, SpotTile } from "@/components/illustrations/spots";
import { Emph } from "@/components/motion/Doodles";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { LinkCard } from "@/components/sections/cards";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/button";
import { solutions } from "@/lib/content/solutions";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Solutions: start from the problem you have",
  description:
    "Not enough leads, stalled sales, a website that doesn't convert, costly ads, software to build, AI to use or a team to find. See how we fix each one.",
  path: "/solutions",
});

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        tone="blush"
        eyebrow="Solutions"
        eyebrowIcon={SpotQuestion}
        title={
          <>
            Start with the problem, <Emph>not the service</Emph>
          </>
        }
        lead="Pick the one that sounds most like you. Each page explains why it happens, how we fix it and where to start."
        primary={{ label: "Book a Free Growth Audit", href: "/growth-audit" }}
        secondary={{ label: "See our services", href: "/services" }}
      />

      <section aria-labelledby="problems-heading" className="section-y-sm bg-background pt-4 sm:pt-6">
        <div className="container-site">
          <h2 id="problems-heading" className="sr-only">
            Problems we solve
          </h2>
          <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {solutions.map((s) => (
              <StaggerItem key={s.slug}>
                <LinkCard
                  href={`/solutions/${s.slug}`}
                  icon={s.icon}
                  tone={s.tone}
                  kicker={s.name}
                  title={`“${s.quote}”`}
                  body={s.short}
                  cta="See how we fix it"
                  size="lg"
                />
              </StaggerItem>
            ))}
            {/* Spans two columns on wide screens, so the last row fills: 7 cards + 2 cells = 3 rows of 3. */}
            <StaggerItem className="lg:col-span-2">
              <div className="group bg-deep relative isolate flex h-full flex-col items-start gap-6 overflow-hidden rounded-3xl p-7 text-white transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-8 lg:flex-row lg:items-center lg:gap-8">
                <div aria-hidden className="bg-glow pointer-events-none absolute inset-0 -z-10 opacity-80" />
                <SpotTile
                  icon={SpotSearch}
                  tone="white"
                  size="xl"
                  className="transition-transform duration-300 group-hover:-rotate-6 motion-reduce:transition-none"
                />
                <div className="flex flex-col items-start">
                  <p className="font-hand text-[1.75rem] leading-none font-bold text-gold-300">not sure which?</p>
                  <p className="mt-3 font-display text-display-4 font-bold">We&apos;ll help you find out</p>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-white/80">
                    The Free Growth Audit looks at how you win customers today and suggests where to start.
                  </p>
                  {/*
                    The button's link covers the whole card. No press nudge: it would shrink the covering layer mid-click.
                    The label may wrap: in the two-column layout the card is narrower than the button.
                  */}
                  <Button
                    asChild
                    variant="gold"
                    className="mt-6 h-auto min-h-11 py-2.5 whitespace-normal after:absolute after:inset-0 after:rounded-3xl active:translate-y-0"
                  >
                    <Link href="/growth-audit">
                      Book a Free Growth Audit <ArrowRight aria-hidden />
                    </Link>
                  </Button>
                </div>
              </div>
            </StaggerItem>
          </Stagger>
        </div>
      </section>
    </>
  );
}
