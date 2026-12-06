import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Starfield } from "@/components/illustrations/Sky";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";

/** A rounded night-sky panel with one clear next step. */
export function CtaBand({
  title = "Not sure where to start?",
  lead = "Book a Free Growth Audit. We look at how you win customers today and suggest the first step.",
  primary = { label: "Book a Free Growth Audit", href: "/growth-audit" },
  secondary = { label: "Book a call", href: "/book" },
}: {
  title?: string;
  lead?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string } | null;
}) {
  return (
    <section className="section-y-sm bg-background">
      <div className="container-site">
        <Reveal>
          <div className="bg-deep relative isolate overflow-hidden rounded-[2rem] px-6 py-14 text-center text-white sm:px-12 sm:py-20">
            <div aria-hidden className="bg-glow pointer-events-none absolute inset-0 -z-10" />
            <Starfield quiet className="-z-10" />
            <h2 className="mx-auto max-w-3xl font-display text-display-2 font-bold">{title}</h2>
            <p className="mx-auto mt-4 max-w-xl text-lead text-balance text-white/80">{lead}</p>
            <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <Button asChild size="lg" variant="gold">
                <Link href={primary.href}>
                  {primary.label} <ArrowRight aria-hidden />
                </Link>
              </Button>
              {secondary && (
                <Button asChild size="lg" variant="glass">
                  <Link href={secondary.href}>{secondary.label}</Link>
                </Button>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
