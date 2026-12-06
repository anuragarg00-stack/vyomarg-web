import type { Metadata } from "next";

import { Horizon, OrbitRing, Starfield } from "@/components/illustrations/Sky";
import { SpotChat, SpotOrbit, SpotPrivacy, SpotTarget, SpotTrend } from "@/components/illustrations/spots";
import { BrandLogo } from "@/components/layout/Logo";
import { Emph, HandNote } from "@/components/motion/Doodles";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { PointCard } from "@/components/sections/cards";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { ArrowLink, SectionHeading } from "@/components/sections/primitives";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "About us: one team for growth and technology",
  // The name's story appears only once the owner has confirmed it.
  description: siteConfig.nameMeaningConfirmed
    ? "What the name Vyomarg means, how we work and what we believe: outcomes over activity, plain English, real proof only, and your work is yours."
    : "How we work and what we believe: outcomes over activity, plain English, real proof only, and the work we make for you is yours.",
  path: "/about",
});

/* Each principle comes from how the business has chosen to work. No company facts are invented here. */
const PRINCIPLES = [
  {
    icon: SpotTarget,
    tone: "mist",
    title: "Outcomes, not activity",
    body: "We plan around what you want more of, such as leads, sales or time back, and report on exactly that.",
  },
  {
    icon: SpotChat,
    tone: "gold",
    title: "Plain English",
    body: "No jargon in our proposals or reports. If we use a technical term, we explain it.",
  },
  {
    icon: SpotTrend,
    tone: "blush",
    title: "Only real proof",
    body: "We never show a review, client logo or number we can't back up. Case studies appear only with our clients' permission.",
  },
  {
    icon: SpotPrivacy,
    tone: "mist",
    title: "Your work is yours",
    body: "You own everything we make for you, including code, designs and content. A non-disclosure agreement (NDA) is available on request.",
  },
] as const;

export default function AboutPage() {
  const { legalName, contact } = siteConfig;
  return (
    <>
      <PageHero
        tone="mist"
        eyebrow={`About ${siteConfig.name}`}
        eyebrowIcon={SpotOrbit}
        title={
          <>
            A clear path through <Emph>a big sky</Emph>
          </>
        }
        lead="We help businesses get more leads, more sales and better technology, from marketing to apps to AI. One team, from the first plan to the results."
        primary={{ label: "Book a call", href: "/book" }}
        secondary={{ label: "How we work", href: "/how-we-work" }}
      />

      {siteConfig.nameMeaningConfirmed && (
        <section aria-labelledby="name-heading" className="bg-background pb-20 sm:pb-28">
          <div className="container-site">
            <Reveal>
              <div className="bg-deep relative isolate overflow-hidden rounded-[2rem] text-white">
                <Starfield clear className="-z-20" />
                {/* Tall enough that the planet's edge passes above the words, not through them. */}
                <Horizon className="-z-10 h-[29rem] sm:h-[21rem]" />
                <div className="relative grid place-items-center px-6 pt-20 pb-20 sm:pt-28 sm:pb-24">
                  <OrbitRing className="top-1/2 left-1/2 -z-10 w-[130%] max-w-[46rem] -translate-x-1/2 -translate-y-1/2 sm:w-[46rem]" />
                  <BrandLogo className="h-24 sm:h-36" />
                </div>
                <div className="relative grid gap-10 px-6 pb-14 text-center sm:grid-cols-2 sm:px-12 sm:pb-20 lg:px-24">
                  <h2 id="name-heading" className="sr-only">
                    What the name means
                  </h2>
                  <Word word="vyoma" script="व्योम" meaning="sky" body="The room your business has to grow: new markets, new customers and new ideas." />
                  <Word word="marg" script="मार्ग" meaning="path" body="The way there: a clear plan, built step by step and improved as we learn." />
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      <section aria-labelledby="principles-heading" className="section-y bg-white">
        <div className="container-site">
          <SectionHeading
            id="principles-heading"
            eyebrow="What we believe"
            note="you can hold us to these"
            title={
              <>
                Four rules <Emph>we work by</Emph>
              </>
            }
          />
          <Stagger className="mt-12 grid gap-4 sm:mt-14 sm:grid-cols-2">
            {PRINCIPLES.map((p) => (
              <StaggerItem key={p.title}>
                <PointCard icon={p.icon} tone={p.tone} title={p.title} body={p.body} tint="background" />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section aria-labelledby="where-heading" className="section-y bg-mist-100">
        <div className="container-site grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <SectionHeading
            id="where-heading"
            eyebrow="Where we work"
            align="left"
            title={
              <>
                Working on <Emph>your hours</Emph>
              </>
            }
            lead="Our team works from India, with working hours that overlap with the US, UK and Australia. You get calls and answers in your working day."
          />
          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-mist-200 bg-white p-6 sm:p-8">
              <h3 className="font-display text-display-4 font-bold text-night-950">One team, every step</h3>
              <p className="mt-2 leading-relaxed text-night-600">
                Marketing, sales, websites, apps and AI sit with the same team, so the plan stays joined up from the first lead to
                the software that serves your customers.
              </p>
              {(legalName || contact.address) && (
                <dl className="mt-6 grid gap-3 border-t border-mist-200 pt-6 text-[0.9375rem]">
                  {legalName && (
                    <div>
                      <dt className="font-semibold text-night-950">Company</dt>
                      <dd className="text-night-600">{legalName}</dd>
                    </div>
                  )}
                  {contact.address && (
                    <div>
                      <dt className="font-semibold text-night-950">Address</dt>
                      <dd className="text-night-600">{contact.address}</dd>
                    </div>
                  )}
                </dl>
              )}
              <ArrowLink href="/how-we-work" className="mt-6">
                How we work
              </ArrowLink>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

function Word({ word, script, meaning, body }: { word: string; script: string; meaning: string; body: string }) {
  return (
    <div className="flex flex-col items-center">
      <HandNote tone="dark" arrow={false}>
        {meaning}
      </HandNote>
      <p className="mt-2 font-display text-display-3 font-bold">
        {word}{" "}
        <span lang="sa" className="text-[0.75em] font-semibold text-mist-400">
          {script}
        </span>
      </p>
      <p className="mt-3 max-w-xs leading-relaxed text-white/85">{body}</p>
    </div>
  );
}
