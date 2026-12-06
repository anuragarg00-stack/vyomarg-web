import type { Metadata } from "next";

import { SpotCalendar, SpotChart, SpotChat, SpotCompass, SpotPrivacy, SpotTile, type SpotIcon } from "@/components/illustrations/spots";
import { Emph, HeadlineText } from "@/components/motion/Doodles";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { PointCard } from "@/components/sections/cards";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqSection } from "@/components/sections/FaqSection";
import { PageHero } from "@/components/sections/PageHero";
import { PathRoute } from "@/components/sections/PathRoute";
import { CheckList, SectionHeading } from "@/components/sections/primitives";
import { faqGroup } from "@/lib/content/faq";
import { currencyNote } from "@/lib/content/packages";
import { engagementModels, measures, processSteps } from "@/lib/content/process";
import type { Tone } from "@/lib/content/types";
import { pageMetadata } from "@/lib/seo";
import { siteConfig, whatsappUrl } from "@/lib/site";
import { listText } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "How we work: process, time zones and contracts",
  description:
    "Discover, plan, build or launch, optimise. Fixed projects, retainers or dedicated teams, on hours that overlap yours, with clear reports and work you own.",
  path: "/how-we-work",
});

export default function HowWeWorkPage() {
  const { hours, payments, contact } = siteConfig;
  // Only the ways to reach us that are set up. Calls are always offered.
  const channels = [...(contact.email ? ["email"] : []), ...(whatsappUrl() ? ["WhatsApp"] : []), "calls"];
  const checkIn = "We agree how and when we'll check in when the work starts.";
  const promises = [
    "Every piece of work starts with a written proposal: the scope, the timeline and the price.",
    "You own everything we make for you, including code, designs and content.",
    "A non-disclosure agreement (NDA) is available on request, before you share anything.",
    currencyNote(),
    ...(payments.length > 0 ? [`You can pay internationally by ${listText(payments, "or")}.`] : []),
  ];

  return (
    <>
      <PageHero
        tone="mist"
        eyebrow="How we work"
        eyebrowIcon={SpotCompass}
        title={<HeadlineText text="A simple way" emph="to work together" />}
        lead="The same four steps for every engagement, three ways to work with us, and clear rules on reporting, ownership and time zones."
        primary={{ label: "Book a call", href: "/book" }}
        secondary={{ label: "Ways to work with us", href: "#models" }}
      />

      <PathRoute
        id="steps-heading"
        note="every engagement"
        title={
          <>
            Four steps, <Emph tone="dark">start to finish</Emph>
          </>
        }
        lead="Discover, plan, build or launch, then optimise. You always know what happens next and what it costs."
        stops={processSteps.map(({ icon: Icon, ...s }) => ({ ...s, icon: <Icon /> }))}
        link={{ label: "Start with a Free Growth Audit", href: "/growth-audit" }}
      />

      <section id="models" aria-labelledby="models-heading" className="section-y bg-background">
        <div className="container-site">
          <SectionHeading
            id="models-heading"
            eyebrow="Engagement models"
            title={
              <>
                Three ways <Emph>to work with us</Emph>
              </>
            }
            lead="Choose the one that fits the work. We'll suggest a model on our first call and set it out in your proposal."
          />
          {/* Each card spans three shared rows, so the Best for and Billing lines sit level across the cards. */}
          <Stagger className="mt-12 grid gap-4 sm:mt-14 md:grid-cols-3">
            {engagementModels.map((m) => (
              <StaggerItem key={m.title} className="row-span-3 grid grid-rows-subgrid gap-0">
                <PointCard icon={m.icon} tone={m.tone} title={m.title} body={m.body} className="h-auto rounded-b-none border-b-0" />
                <dl className="border-x border-t border-mist-200 bg-mist-50 px-6 pt-6 text-[0.9375rem] sm:px-7">
                  <dt className="font-semibold text-night-950">Best for</dt>
                  <dd className="text-night-600">{m.bestFor}</dd>
                </dl>
                <dl className="rounded-b-3xl border-x border-b border-mist-200 bg-mist-50 px-6 pt-3 pb-6 text-[0.9375rem] sm:px-7">
                  <dt className="font-semibold text-night-950">Billing</dt>
                  <dd className="text-night-600">{m.billing}</dd>
                </dl>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section aria-labelledby="day-heading" className="section-y bg-white">
        <div className="container-site">
          <SectionHeading
            id="day-heading"
            eyebrow="Day to day"
            title={
              <>
                What working with us <Emph>feels like</Emph>
              </>
            }
          />
          <Stagger className="mt-12 grid gap-4 sm:mt-14 md:grid-cols-2">
            <StaggerItem>
              <Panel icon={SpotCalendar} tone="mist" title="Hours that overlap with yours">
                <p>
                  Our team works from India, with working hours that overlap with the US, UK and Australia, so calls fit into
                  your working day.
                </p>
                {hours && <p className="mt-3 font-semibold text-night-900">{hours}</p>}
              </Panel>
            </StaggerItem>
            <StaggerItem>
              <Panel icon={SpotChat} tone="gold" title="Easy to reach">
                <p>{channels.length > 1 ? `Talk to us by ${listText(channels, "or")}, whichever suits you. ${checkIn}` : checkIn}</p>
              </Panel>
            </StaggerItem>
            <StaggerItem>
              <Panel icon={SpotChart} tone="blush" title="Reports you can read">
                <p>Regular reports in plain English, on the measures we agreed in your proposal, such as:</p>
                <ul className="mt-3 grid gap-1.5">
                  {measures.map((m) => (
                    <li key={m.title} className="flex gap-2">
                      <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-500" />
                      <span>
                        <span className="font-semibold text-night-900">{m.title}:</span> {m.body.charAt(0).toLowerCase() + m.body.slice(1)}
                      </span>
                    </li>
                  ))}
                </ul>
              </Panel>
            </StaggerItem>
            <StaggerItem>
              <Panel icon={SpotPrivacy} tone="mist" title="Contracts, ownership and payment">
                <CheckList items={promises} />
              </Panel>
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      <FaqSection
        id="process-faq-heading"
        items={faqGroup("process-and-timelines")}
        title="Questions about the process"
        className="bg-mist-100"
        schema={false}
      />

      <CtaBand />
    </>
  );
}

/** A day-to-day panel: a spot on its tile, like the cards elsewhere, then a title and its text. */
function Panel({ icon, tone, title, children }: { icon: SpotIcon; tone: Tone; title: string; children: React.ReactNode }) {
  return (
    <div className="flex h-full flex-col rounded-3xl border border-mist-200 bg-background p-6 text-[0.9875rem] leading-relaxed text-night-700 sm:p-8">
      <SpotTile icon={icon} tone={tone} size="lg" />
      <h3 className="mt-5 mb-2 font-display text-display-4 font-bold text-night-950">{title}</h3>
      {children}
    </div>
  );
}
