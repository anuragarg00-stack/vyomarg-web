import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { HorizonEdge, Starfield } from "@/components/illustrations/Sky";
import { Emph, Swoosh } from "@/components/motion/Doodles";
import { SectionHeading } from "@/components/sections/primitives";
import { ScoreCards } from "@/components/sections/ScoreCards";
import { Button } from "@/components/ui/button";

export function ScoresBand() {
  return (
    <section aria-labelledby="scores-heading" className="bg-deep relative isolate overflow-hidden text-white">
      <HorizonEdge className="text-background" />
      <div aria-hidden className="bg-glow pointer-events-none absolute inset-0 -z-10 opacity-80" />
      <Starfield quiet className="-z-10" />
      <div className="section-y container-site">
        <SectionHeading
          id="scores-heading"
          tone="dark"
          eyebrow="Lead scores"
          note="rules, not guesswork"
          title={
            <>
              {"Four scores. "}
              <br className="max-[380px]:hidden" />
              <Emph tone="dark" underline={false}>
                One <Swoosh>recommendation.</Swoosh>
              </Emph>
            </>
          }
          lead="Each score adds up points for what we have on file. Fixed rules then choose one recommendation. A score shows how well a company matches, not whether it will buy."
        />
        <ScoreCards tone="dark" className="mt-14" />
        <div className="mt-12 flex justify-center">
          <Button asChild size="lg" variant="inverse">
            <Link href="/features/lead-scores#rules">
              Try the rules yourself <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
