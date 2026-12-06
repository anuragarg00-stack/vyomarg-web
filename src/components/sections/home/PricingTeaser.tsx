import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { SpotReceipt, SpotRupee, SpotTelescope, SpotTile } from "@/components/illustrations/spots";
import { Emph, Swoosh } from "@/components/motion/Doodles";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/sections/primitives";
import { Button } from "@/components/ui/button";
import { pricing, recordPriceText } from "@/lib/site";
import { credits, formatINR } from "@/lib/utils";

const FACTS = [
  {
    icon: SpotTelescope,
    tone: "mist",
    title: "Searching is free",
    body: "So are filtering, sorting, scores and opening a record.",
  },
  {
    icon: SpotRupee,
    tone: "gold",
    title: `${recordPriceText()} per record`,
    body: `₹1 buys ${credits(pricing.creditsPerInr)} at the current price. Once you've unlocked a record, seeing it again or downloading it is free.`,
  },
  {
    icon: SpotReceipt,
    tone: "blush",
    title: "No subscription",
    body: `Add credits when you need them, from ${formatINR(pricing.minRechargeInr)}. They don't expire.`,
  },
] as const;

export function PricingTeaser() {
  return (
    <section aria-labelledby="price-heading" className="section-y bg-background">
      <div className="container-site">
        <SectionHeading
          id="price-heading"
          eyebrow="Pricing"
          note="no plans to compare"
          title={
            <>
              {"Search for free. "}
              <Emph underline={false}>
                Pay <Swoosh>to unlock.</Swoosh>
              </Emph>
            </>
          }
        />
        <Stagger className="mt-12 grid gap-4 sm:mt-14 md:grid-cols-3">
          {FACTS.map((f) => (
            <StaggerItem key={f.title}>
              <div className="h-full rounded-3xl border border-mist-200 bg-white p-7">
                <SpotTile icon={f.icon} size="lg" tone={f.tone} />
                <h3 className="mt-5 font-display text-display-4 font-bold text-night-950">{f.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-night-600">{f.body}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-10 flex justify-center">
          <Button asChild size="lg" variant="deep">
            <Link href="/pricing">
              Work out your cost <ArrowRight aria-hidden />
            </Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
