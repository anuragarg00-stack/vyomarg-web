import type { Metadata } from "next";

import { Horizon, OrbitRing, Starfield } from "@/components/illustrations/Sky";
<<<<<<< HEAD
import { SpotChat, SpotOrbit, SpotPrivacy, SpotTarget, SpotTrend } from "@/components/illustrations/spots";
import { BrandLogo } from "@/components/layout/Logo";
import { Emph, HandNote } from "@/components/motion/Doodles";
=======
import { SpotCompass, SpotOrbit, SpotQuestion, SpotReceipt, SpotTile, SpotUnlock } from "@/components/illustrations/spots";
import { BrandLogo } from "@/components/layout/Logo";
import { Emph, HandNote, Swoosh } from "@/components/motion/Doodles";
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { PointCard } from "@/components/sections/cards";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { ArrowLink, SectionHeading } from "@/components/sections/primitives";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
<<<<<<< HEAD
  title: "About us: one team for growth and technology",
  // The name's story appears only once the owner has confirmed it.
  description: siteConfig.nameMeaningConfirmed
    ? "What the name Vyomarg means, how we work and what we believe: outcomes over activity, plain English, real proof only, and your work is yours."
    : "How we work and what we believe: outcomes over activity, plain English, real proof only, and the work we make for you is yours.",
=======
  title: "About",
  description: "What Business Data is for, what the name stands for, and the rules we try to build it by.",
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
  path: "/about",
});

/* Each principle comes from how the business has chosen to work. No company facts are invented here. */
const PRINCIPLES = [
  {
<<<<<<< HEAD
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
=======
    icon: SpotReceipt,
    tone: "gold",
    title: "Show the cost first",
    body: "When something uses credits, you see the cost and your new balance before you confirm.",
    link: { href: "/pricing", label: "See the prices" },
  },
  {
    icon: SpotUnlock,
    tone: "blush",
    title: "Charge once",
    body: "Once you unlock a record, opening or downloading it again is free for as long as it stays in our database.",
    link: { href: "/features/unlock-contacts", label: "How unlocking works" },
  },
  {
    icon: SpotCompass,
    tone: "mist",
    title: "Keep the rules in the open",
    body: "Fixed rules choose every recommendation. You can read them on this site, and try them yourself.",
    link: { href: "/features/lead-scores#rules", label: "Try the rules" },
  },
  {
    icon: SpotQuestion,
    tone: "gold",
    title: "Say what we haven't checked",
    body: "We don't test phone numbers or emails, so we say so. If a number doesn't work, you can flag it and tell us.",
    link: { href: "/data", label: "About the data" },
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
  },
] as const;

export default function AboutPage() {
  const { legalName, contact } = siteConfig;
  return (
    <>
      <PageHero
<<<<<<< HEAD
        tone="mist"
        eyebrow={`About ${siteConfig.name}`}
=======
        tone="gold"
        eyebrow="About Business Data"
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
        eyebrowIcon={SpotOrbit}
        title={
          <>
            Business data <Emph>you can check</Emph>
          </>
        }
<<<<<<< HEAD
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
=======
        lead="There are more companies than you could ever call. Business Data helps you choose where to start, and tells you what it hasn't checked."
        primary={null}
      />

      <section aria-labelledby="name-heading" className="bg-background pb-20 sm:pb-28">
        <div className="container-site">
          <Reveal>
            <div className="bg-deep relative isolate overflow-hidden rounded-[2rem] text-white">
              <Starfield clear className="-z-20" />
              {/* Tall enough that the planet's edge passes above the words, not through them. */}
              <Horizon className="-z-10 h-[29rem] sm:h-[21rem]" />
              <div className="relative grid place-items-center px-6 pt-20 pb-20 sm:pt-28 sm:pb-24">
                <OrbitRing className="top-1/2 left-1/2 -z-10 w-[130%] max-w-[48rem] -translate-x-1/2 -translate-y-1/2 sm:w-[48rem]" />
                {/* Sized so the whole logo, words included, sits inside the ring. */}
                <BrandLogo className="h-24 sm:h-40" />
              </div>
              <div className="relative grid gap-10 px-6 pb-14 text-center sm:grid-cols-2 sm:px-12 sm:pb-20 lg:px-24">
                <h2 id="name-heading" className="sr-only">
                  What the name stands for
                </h2>
                <Word word="Business" meaning="the companies" body="Companies you could sell to, filtered by state, city, industry and company type." />
                <Word word="Data" meaning="the records" body="Contact details and four scores on each one, with a clear note of what nobody has checked." />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830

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
<<<<<<< HEAD
                <PointCard icon={p.icon} tone={p.tone} title={p.title} body={p.body} tint="background" />
=======
                <div className="flex h-full flex-col items-start rounded-3xl border border-mist-200 bg-background p-7 sm:p-9">
                  <SpotTile icon={p.icon} size="xl" tone={p.tone} />
                  <h3 className="mt-6 font-display text-display-4 font-bold text-night-950">{p.title}</h3>
                  <p className="mt-2 mb-6 leading-relaxed text-night-600">{p.body}</p>
                  <ArrowLink href={p.link.href} className="mt-auto">
                    {p.link.label}
                  </ArrowLink>
                </div>
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

<<<<<<< HEAD
      <section aria-labelledby="where-heading" className="section-y bg-mist-100">
        <div className="container-site grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
=======
      <section aria-labelledby="job-heading" className="section-y bg-mist-100">
        <div className="container-site">
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
          <SectionHeading
            id="where-heading"
            eyebrow="Where we work"
            align="left"
            title={
              <>
                Working on <Emph>your hours</Emph>
              </>
            }
<<<<<<< HEAD
            lead="Our team works from India, with working hours that overlap with the US, UK and Australia. You get calls and answers in your working day."
=======
            lead="Business Data helps you find companies and choose which ones to call. It doesn't make calls, send messages or track deals, so you use it alongside your phone and CRM."
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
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

function Word({ word, meaning, body }: { word: string; meaning: string; body: string }) {
  return (
    <div className="flex flex-col items-center">
      <HandNote tone="dark" arrow={false}>
        {meaning}
      </HandNote>
<<<<<<< HEAD
      <p className="mt-2 font-display text-display-3 font-bold">
        {word}{" "}
        <span lang="sa" className="text-[0.75em] font-semibold text-mist-400">
          {script}
        </span>
      </p>
=======
      <p className="mt-2 font-display text-display-3 font-bold">{word}</p>
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
      <p className="mt-3 max-w-xs leading-relaxed text-white/85">{body}</p>
    </div>
  );
}
