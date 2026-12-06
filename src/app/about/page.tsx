import type { Metadata } from "next";

import { Horizon, OrbitRing, Starfield } from "@/components/illustrations/Sky";
import { SpotCompass, SpotOrbit, SpotQuestion, SpotReceipt, SpotTile, SpotUnlock } from "@/components/illustrations/spots";
import { BrandLogo } from "@/components/layout/Logo";
import { Emph, HandNote, Swoosh } from "@/components/motion/Doodles";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { ArrowLink, SectionHeading } from "@/components/sections/primitives";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description: "What Business Data is for, what the name stands for, and the rules we try to build it by.",
  path: "/about",
});

/* Each principle describes something the product does today. No company facts are invented here. */
const PRINCIPLES = [
  {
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
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHero
        tone="gold"
        eyebrow="About Business Data"
        eyebrowIcon={SpotOrbit}
        title={
          <>
            Business data <Emph>you can check</Emph>
          </>
        }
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

      <section aria-labelledby="principles-heading" className="section-y bg-white">
        <div className="container-site">
          <SectionHeading
            id="principles-heading"
            eyebrow="How we work"
            note="you can check each one"
            title={
              <>
                Four rules{" "}
                <Emph underline={false}>
                  we <Swoosh>build by</Swoosh>
                </Emph>
              </>
            }
          />
          <Stagger className="mt-12 grid gap-4 sm:mt-14 sm:grid-cols-2">
            {PRINCIPLES.map((p) => (
              <StaggerItem key={p.title}>
                <div className="flex h-full flex-col items-start rounded-3xl border border-mist-200 bg-background p-7 sm:p-9">
                  <SpotTile icon={p.icon} size="xl" tone={p.tone} />
                  <h3 className="mt-6 font-display text-display-4 font-bold text-night-950">{p.title}</h3>
                  <p className="mt-2 mb-6 leading-relaxed text-night-600">{p.body}</p>
                  <ArrowLink href={p.link.href} className="mt-auto">
                    {p.link.label}
                  </ArrowLink>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section aria-labelledby="job-heading" className="section-y bg-mist-100">
        <div className="container-site">
          <SectionHeading
            id="job-heading"
            title={
              <>
                Made for <Emph>one job</Emph>
              </>
            }
            lead="Business Data helps you find companies and choose which ones to call. It doesn't make calls, send messages or track deals, so you use it alongside your phone and CRM."
          />
          <div className="mt-8 flex justify-center">
            <ArrowLink href="/product">See how it works</ArrowLink>
          </div>
        </div>
      </section>

      <CtaBand secondary={{ label: "Contact us", href: "/contact" }} />
    </>
  );
}

function Word({ word, meaning, body }: { word: string; meaning: string; body: string }) {
  return (
    <div className="flex flex-col items-center">
      <HandNote tone="dark" arrow={false}>
        {meaning}
      </HandNote>
      <p className="mt-2 font-display text-display-3 font-bold">{word}</p>
      <p className="mt-3 max-w-xs leading-relaxed text-white/85">{body}</p>
    </div>
  );
}
