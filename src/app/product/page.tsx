import type { Metadata } from "next";

import { SpotPhone, SpotRocket, SpotSheet, SpotTile, SpotWorkflow } from "@/components/illustrations/spots";
import { Emph, Swoosh } from "@/components/motion/Doodles";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { AppWindow, Phone } from "@/components/product/AppWindow";
import { CtaBand } from "@/components/sections/CtaBand";
import { DarkHero } from "@/components/sections/DarkHero";
import { FeatureCards } from "@/components/sections/FeatureCards";
import { Journey } from "@/components/sections/Journey";
import { CheckList, SampleNote, SectionHeading } from "@/components/sections/primitives";
import { ProductTour } from "@/components/sections/ProductTour";
import { screens } from "@/lib/content/screens";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "How it works",
  description:
    "From a search to a sales call in five steps: find companies, compare their scores, unlock the records you want, call, and report numbers that don't work.",
  path: "/product",
});

const WORKS_WITH = [
  {
    icon: SpotPhone,
    tone: "mist",
    title: "Your phone",
    body: "Copy a number from Business Data and call it the way you do now.",
  },
  {
    icon: SpotSheet,
    tone: "gold",
    title: "Your spreadsheets",
    body: "Download records as Excel or CSV. Every file has the same columns.",
  },
  {
    icon: SpotWorkflow,
    tone: "blush",
    title: "Your CRM",
    body: "Import the file you download. Business Data doesn't connect to other tools directly.",
  },
] as const;

export default function ProductPage() {
  return (
    <>
      <DarkHero
        eyebrow="How it works"
        eyebrowIcon={SpotRocket}
        title={
          <>
            From a search{" "}
            <Emph tone="dark" underline={false}>
              to <Swoosh>a sales call</Swoosh>
            </Emph>
          </>
        }
        lead="Business Data does one job: it helps you find companies and choose which ones to call. Here is how, from start to finish."
        secondary={{ label: "Try the demo", href: "/#try" }}
        className="pb-14 sm:pb-20"
      >
        <HeroScreens />
        <SampleNote tone="dark" className="mt-8 text-center" />
      </DarkHero>

      <Journey />
      <ProductTour />

      <section aria-labelledby="fits-heading" className="section-y bg-background">
        <div className="container-site">
          <SectionHeading
            id="fits-heading"
            note="no need to switch"
            title={
              <>
                Works with <Emph>what you have</Emph>
              </>
            }
            lead="Business Data is for finding and choosing companies. It doesn't include calling, WhatsApp, reminders or a sales pipeline, so use it with the tools you already have."
          />
          <Stagger className="mt-12 grid gap-4 sm:mt-14 md:grid-cols-3">
            {WORKS_WITH.map((w) => (
              <StaggerItem key={w.title}>
                <div className="h-full rounded-3xl border border-mist-200 bg-white p-7">
                  <SpotTile icon={w.icon} size="lg" tone={w.tone} />
                  <h3 className="mt-5 font-display text-display-4 font-bold text-night-950">{w.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-night-600">{w.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section aria-labelledby="phone-heading" className="section-y overflow-hidden bg-gold-50">
        <div className="container-site grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              id="phone-heading"
              align="left"
              note="nothing to install"
              title={
                <>
                  It opens <Emph>on your phone</Emph> too
                </>
              }
              lead="Business Data runs in a web browser, so you can check a record or add credits when you are away from your desk."
            />
            <CheckList
              className="mt-8"
              items={[
                "Filters open in a side panel",
                "A record fills the screen",
                "The company table scrolls sideways, so use a larger screen for long lists",
              ]}
            />
            <SampleNote className="mt-8" />
          </div>
          <Reveal className="mx-auto flex w-full max-w-[31rem] items-start justify-center gap-4 sm:gap-6">
            <Phone screen={screens.phoneLead} sizes="240px" className="mx-0 w-1/2 max-w-[14.5rem]" />
            <Phone screen={screens.phoneRecharge} sizes="240px" className="mx-0 mt-10 w-1/2 max-w-[14.5rem]" />
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="features-heading" className="section-y bg-white">
        <div className="container-site">
          <SectionHeading id="features-heading" title="A closer look at each part" />
          <FeatureCards className="mt-12 sm:mt-14" />
        </div>
      </section>

      <CtaBand />
    </>
  );
}

/** Three screens fanned out; just the middle one on small screens. */
function HeroScreens() {
  return (
    <div className="relative">
      <div aria-hidden className="absolute top-[14%] -left-[9%] hidden w-[52%] -rotate-6 lg:block">
        <AppWindow screen={{ ...screens.dashboard, alt: "" }} sizes="520px" className="shadow-frame" />
      </div>
      <div aria-hidden className="absolute top-[14%] -right-[9%] hidden w-[52%] rotate-6 lg:block">
        <AppWindow screen={{ ...screens.purchased, alt: "" }} sizes="520px" className="shadow-frame" />
      </div>
      <div className="relative mx-auto lg:w-[74%]">
        <AppWindow screen={screens.leads} priority sizes="(min-width: 1080px) 760px, 92vw" className="shadow-frame" />
      </div>
    </div>
  );
}
