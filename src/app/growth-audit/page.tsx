import type { Metadata } from "next";

import {
  SpotBrowser,
  SpotChat,
  SpotCompass,
  SpotSearch,
  SpotTile,
  SpotWorkflow,
  type SpotIcon,
  type SpotTone,
} from "@/components/illustrations/spots";
import { Emph, Swoosh } from "@/components/motion/Doodles";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { BookSection } from "@/components/sections/BookSection";
import { DarkHero } from "@/components/sections/DarkHero";
import { FaqSection } from "@/components/sections/FaqSection";
import { ArrowLink, SectionHeading } from "@/components/sections/primitives";
import { faqsByQuestion } from "@/lib/content/faq";
import { packageBySlug } from "@/lib/content/packages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Free Growth Audit: find where to start",
  description:
    "A free call where we look at how you win customers today, from your marketing and website to your sales process and tools, and suggest where to start.",
  path: "/growth-audit",
});

/**
 * A picture for each line of the audit's `includes` in packages.ts, in order.
 * The words come only from there, so this page can't claim more than the package does.
 */
type Picture = { icon: SpotIcon; tone: SpotTone };
const PICTURES: Picture[] = [
  { icon: SpotChat, tone: "mist" },
  { icon: SpotBrowser, tone: "gold" },
  { icon: SpotWorkflow, tone: "blush" },
  { icon: SpotCompass, tone: "mist" },
];
/** For any line added to `includes` beyond the pictures above. */
const SPARE: Picture = { icon: SpotSearch, tone: "gold" };

export default function GrowthAuditPage() {
  const audit = packageBySlug("growth-audit");
  return (
    <>
      <DarkHero
        eyebrow="Free Growth Audit"
        eyebrowIcon={SpotSearch}
        title={
          <>
            A free look at how you{" "}
            <Emph tone="dark" underline={false}>
              win <Swoosh>customers</Swoosh>
            </Emph>
          </>
        }
        lead="We look at your marketing, website, sales process and tools, then suggest where to start. It's free."
        primary={{ label: "Book your free audit", href: "#book-form" }}
        secondary={{ label: "What we look at", href: "#look" }}
      />

      <section id="look" aria-labelledby="look-heading" className="section-y bg-background">
        <div className="container-site">
          <SectionHeading
            id="look-heading"
            eyebrow="What's included"
            note="what we look at"
            title={
              <>
                The whole way <Emph>you win customers</Emph>
              </>
            }
            lead="Growth problems rarely sit in one place, so we look at your marketing, your website, your sales process and your tools together."
          />
          <Stagger className="mt-12 grid gap-4 sm:mt-14 sm:grid-cols-2 xl:grid-cols-4">
            {audit.includes.map((item, i) => {
              const picture = PICTURES[i] ?? SPARE;
              return (
                <StaggerItem key={item}>
                  <div className="flex h-full flex-col items-start rounded-3xl border border-mist-200 bg-white p-6 sm:p-7">
                    <SpotTile icon={picture.icon} tone={picture.tone} size="lg" />
                    <p className="mt-5 font-display text-[1.1875rem] leading-tight font-bold text-night-950">{item}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      <section aria-labelledby="fit-heading" className="section-y bg-white">
        <div className="container-site grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <SectionHeading
            id="fit-heading"
            eyebrow="Who it's for"
            align="left"
            title={
              <>
                A clear <Emph>first step</Emph>
              </>
            }
            lead={audit.bestFor}
          />
          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-gold-100 bg-gold-50 p-6 sm:p-8">
              <h3 className="font-display text-display-4 font-bold text-night-950">Already know what you need?</h3>
              <p className="mt-2 leading-relaxed text-night-700">Then you can skip straight to a call about it.</p>
              <ArrowLink href="/book" className="mt-4">
                Book a call
              </ArrowLink>
            </div>
          </Reveal>
        </div>
      </section>

      <BookSection
        kind="audit"
        note="It's free"
        title={
          <>
            Book your <Emph tone="dark">free audit</Emph>
          </>
        }
        lead="Tell us a little about your business and what you'd like to improve."
        edgeClassName="text-white"
      />

      <FaqSection
        id="audit-faq-heading"
        items={faqsByQuestion(
          "What happens on the Free Growth Audit?",
          "Is the Free Growth Audit really free?",
          "Where should we start if we're not sure what we need?",
          "Can we have an NDA before we share details?",
        )}
        title="Questions about the audit"
        schema={false}
        className="bg-background"
      />
    </>
  );
}
