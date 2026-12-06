import type { Metadata } from "next";
import Link from "next/link";

import { SpotBuildings } from "@/components/illustrations/spots";
import { Emph } from "@/components/motion/Doodles";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { LinkCard } from "@/components/sections/cards";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { industries } from "@/lib/content/industries";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Industries: growth support for your sector",
  description:
    "Marketing, sales, websites, apps and AI for SaaS, e-commerce, professional services, real estate, healthcare clinics, and manufacturing and B2B firms.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        tone="gold"
        eyebrow="Industries"
        eyebrowIcon={SpotBuildings}
        title={
          <>
            Growth that fits <Emph>your sector</Emph>
          </>
        }
        lead="Every sector wins customers differently. These are the ones we focus on, and how our services fit each one."
        primary={{ label: "Book a Free Growth Audit", href: "/growth-audit" }}
        secondary={{ label: "See our services", href: "/services" }}
      />

      <section aria-labelledby="industries-heading" className="section-y-sm bg-background pt-4 sm:pt-6">
        <div className="container-site">
          <h2 id="industries-heading" className="sr-only">
            Industries we serve
          </h2>
          <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((i) => (
              <StaggerItem key={i.slug}>
                <LinkCard href={`/industries/${i.slug}`} icon={i.icon} tone={i.tone} title={i.name} body={i.short} cta="See how we help" size="lg" />
              </StaggerItem>
            ))}
          </Stagger>
          <p className="mx-auto mt-10 max-w-xl text-center text-[0.9375rem] text-balance text-night-600">
            In a different sector? Our services aren&apos;t limited to these.{" "}
            <Link
              href="/book"
              className="rounded-sm font-semibold text-brand-700 underline decoration-brand-700/25 decoration-2 underline-offset-4 outline-none hover:text-brand-600 hover:decoration-brand-600 focus-visible:ring-[3px] focus-visible:ring-ring/60"
            >
              Book a call
            </Link>{" "}
            and tell us about yours.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
