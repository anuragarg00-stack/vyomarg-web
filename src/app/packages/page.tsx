import type { Metadata } from "next";
import Link from "next/link";

import { SpotCoins, SpotTile } from "@/components/illustrations/spots";
import { Emph } from "@/components/motion/Doodles";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { PackageCard } from "@/components/sections/cards";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqSection } from "@/components/sections/FaqSection";
import { PageHero } from "@/components/sections/PageHero";
import { ArrowLink, SectionHeading } from "@/components/sections/primitives";
import { Button } from "@/components/ui/button";
import { faqGroup } from "@/lib/content/faq";
import { packageBySlug, packages } from "@/lib/content/packages";
import { pageMetadata } from "@/lib/seo";
import { priceText, siteConfig } from "@/lib/site";
import { listText } from "@/lib/utils";

const paid = packages.filter((p) => p.billing !== "free");

/** True once the owner has set a starting price for at least one paid package in site.ts. */
const anyPrice = paid.some((p) => priceText(p.slug, p.billing).known);

// Promise prices in search results only when the page shows one.
export const metadata: Metadata = pageMetadata(
  anyPrice
    ? {
        title: "Packages and starting prices",
        description:
          "Starting prices in US dollars for Lead Engine, Growth Marketing, Website Launch, MVP, AI Starter and Dedicated Team, plus a Free Growth Audit.",
        path: "/packages",
      }
    : {
        title: "Packages: what each one includes",
        description:
          "What Lead Engine, Growth Marketing, Website Launch, MVP, AI Starter and Dedicated Team each include, plus a Free Growth Audit to help you choose.",
        path: "/packages",
      },
);

export default function PackagesPage() {
  const audit = packageBySlug("growth-audit");

  return (
    <>
      <PageHero
        tone="gold"
        eyebrow="Packages"
        eyebrowIcon={SpotCoins}
        title={
          <>
            Clear packages <Emph>to start from</Emph>
          </>
        }
        lead={
          anyPrice
            ? "Each package shows its starting price in US dollars. Your proposal then sets out the exact scope, timeline and price."
            : "Each package is a starting point. Your proposal sets out the exact scope, timeline and price before any work starts."
        }
        primary={{ label: "Book a Free Growth Audit", href: "/growth-audit" }}
        secondary={{ label: "Book a call", href: "/book" }}
      />

      <section aria-labelledby="audit-heading" className="bg-background pt-4 sm:pt-6">
        <div className="container-site">
          <Reveal>
            <div className="bg-deep relative isolate grid items-center gap-6 overflow-hidden rounded-3xl p-6 text-white sm:p-8 lg:grid-cols-[auto_1fr_auto] lg:gap-8">
              <div aria-hidden className="bg-glow pointer-events-none absolute inset-0 -z-10 opacity-80" />
              <SpotTile icon={audit.icon} tone="white" size="xl" />
              <div>
                <p className="text-sm font-semibold text-gold-300">Free · the easiest place to start</p>
                <h2 id="audit-heading" className="mt-1 font-display text-display-4 font-bold">
                  {audit.name}
                </h2>
                <p className="mt-2 max-w-2xl text-[0.9375rem] leading-relaxed text-white/80">{audit.summary}</p>
              </div>
              <Button asChild size="lg" variant="gold">
                <Link href="/growth-audit">Book your free audit</Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Its own heading, so the paid packages don't sit under the audit's. */}
      <section aria-labelledby="packages-heading" className="section-y-sm bg-background">
        <h2 id="packages-heading" className="sr-only">
          Packages
        </h2>
        <div className="container-site">
          <Stagger className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {paid.map((p) => (
              <StaggerItem key={p.slug}>
                <PackageCard pkg={p} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section aria-labelledby="terms-heading" className="section-y-sm bg-mist-100">
        <div className="container-site">
          <SectionHeading
            id="terms-heading"
            eyebrow="Good to know"
            title={
              <>
                Prices, payment <Emph>and ownership</Emph>
              </>
            }
          />
          <div className="mt-10 grid gap-4 sm:mt-12 md:grid-cols-3">
            <Fact title="Currencies">
              {anyPrice
                ? "Starting prices are in US dollars. We can show pounds, euros or Australian dollars where it helps."
                : "Prices are quoted in US dollars in your proposal."}
            </Fact>
            <Fact title="Payment">
              {siteConfig.payments.length > 0
                ? `You can pay internationally by ${listText(siteConfig.payments)}. Your proposal sets out when each payment is due.`
                : "Your proposal sets out how and when each payment is made."}
            </Fact>
            <Fact title="Ownership">
              You own everything we make for you. A non-disclosure agreement (NDA) is available on request, before you share anything.
            </Fact>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3">
            <ArrowLink href="/how-we-work#models">Ways to work with us</ArrowLink>
            <ArrowLink href="/refunds">Refund policy</ArrowLink>
          </div>
        </div>
      </section>

      <FaqSection
        id="pricing-faq-heading"
        items={faqGroup("pricing-and-payment")}
        title="Questions about pricing"
        schema={false}
        className="bg-white"
      />

      <CtaBand />
    </>
  );
}

function Fact({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-3xl border border-mist-200 bg-white p-6">
      <h3 className="font-display text-[1.1875rem] font-bold text-night-950">{title}</h3>
      <p className="mt-2 text-[0.9375rem] leading-relaxed text-night-600">{children}</p>
    </div>
  );
}
