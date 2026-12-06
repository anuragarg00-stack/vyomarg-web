import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

import { Horizon, OrbitRing, Starfield } from "@/components/illustrations/Sky";
import { Emph, HandNote, Sparkle, Swoosh } from "@/components/motion/Doodles";
import { Rise } from "@/components/motion/Reveal";
import { Laptop, ScreenCrop } from "@/components/product/AppWindow";
import { SampleNote } from "@/components/sections/primitives";
import { Button } from "@/components/ui/button";
import type { CropName } from "@/lib/content/screens";
import { screens } from "@/lib/content/screens";
import { cn } from "@/lib/utils";

const PROOF = ["Free to search and filter", "No card needed to sign up", "Each record charged only once"];

/**
 * A close-up of one part of the product beside the laptop. It holds still: it
 * carries a label, and moving information has to be something people can stop.
 */
function Floating({ name, label, className }: { name: CropName; label: string; className?: string }) {
  return (
    <div className={cn("absolute hidden lg:block", className)}>
      <ScreenCrop name={name} sizes="300px" className="shadow-frame" />
      <span className="absolute -top-4 left-3 rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-night-950 shadow-card">
        {label}
      </span>
    </div>
  );
}

/**
 * The opening: dawn from orbit. The logo's ring runs around the laptop, which
 * takes the place the wordmark has in the logo.
 */
export function Hero() {
  return (
    <section className="bg-deep relative isolate overflow-hidden text-white">
      <Starfield clear className="-z-20" />

      <div className="container-site relative pt-28 text-center sm:pt-32 lg:pt-40">
        <Rise y={12}>
          {/* A plain link, so keyboard focus moves to the demo along with the page. */}
          <a
            href="#try"
            className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 py-1 pr-3 pl-1 text-sm font-medium text-white/90 backdrop-blur-sm transition-colors outline-none hover:border-white/30 hover:bg-white/15 focus-visible:ring-[3px] focus-visible:ring-white/40"
          >
            <span className="rounded-full bg-gold-400 px-2 py-0.5 text-xs font-semibold text-night-950">Demo</span>
            Try it here, with no account
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </a>
        </Rise>

        <div className="relative mx-auto max-w-5xl">
          <Sparkle className="top-2 left-[4%] hidden text-gold-400 sm:block" />
          <Sparkle className="top-[58%] right-[2%] hidden size-5 text-spark-500 sm:block" delay={-2} />
          <div className="mt-7 flex justify-center sm:justify-start sm:pl-[17%]">
            <HandNote tone="dark">four scores on every record</HandNote>
          </div>
          <Rise fade={false}>
            <h1 className="mt-2 font-display text-display-1 font-bold">
              {"Find the companies "}
              <br className="hidden sm:block" />
              <Emph tone="dark" underline={false}>
                that are <Swoosh>worth calling.</Swoosh>
              </Emph>
            </h1>
          </Rise>
        </div>
        <Rise delay={0.1}>
          <p className="mx-auto mt-7 max-w-2xl text-lead text-white/85">
            Search company records by place, industry and type. Four scores help you choose who to call first. When you
            find a company you want to speak to, use credits to unlock its contact details.
          </p>
        </Rise>
        <Rise delay={0.15}>
          <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Button asChild size="lg" variant="gold">
              <Link href="/signup">
                Start free <ArrowRight aria-hidden />
              </Link>
            </Button>
            <Button asChild size="lg" variant="glass">
              <Link href="/product">See how it works</Link>
            </Button>
          </div>
          <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/85">
            {PROOF.map((p) => (
              <li key={p} className="flex items-center gap-1.5">
                <CheckCircle2 className="size-4 text-gold-400" aria-hidden />
                {p}
              </li>
            ))}
          </ul>
        </Rise>

        <div className="relative mx-auto mt-16 max-w-5xl pb-14 text-left sm:mt-20 sm:pb-20">
          <OrbitRing className="top-[44%] left-1/2 -z-10 w-[150%] -translate-x-1/2 -translate-y-1/2" />
          <Rise fade={false} y={48}>
            <Laptop screen={screens.leads} priority sizes="(min-width: 1080px) 930px, 90vw" className="hidden sm:block" />
            {/* A whole desktop screen is too small to read on a phone, so phones get the scores close up. */}
            <ScreenCrop name="scores" sizes="92vw" className="shadow-frame sm:hidden" />
          </Rise>
          <Floating name="scores" label="Four scores" className="top-[17%] -left-4 w-[15rem] xl:-left-24" />
          <Floating name="exportDialog" label="The cost, before you confirm" className="top-[36%] -right-4 w-[15.5rem] xl:-right-24" />
          <SampleNote tone="dark" className="mt-6 text-center" />
        </div>
      </div>

      {/*
       * Last in the section, so a page that arrives in parts never draws the
       * planet before the content above it. -z-20 keeps it under the orbit ring;
       * coming after the stars puts it in front of them.
       */}
      <Horizon className="-z-20 h-[21rem] sm:h-[36rem]" />
    </section>
  );
}
