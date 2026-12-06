import { Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { PillarOrbit } from "@/components/illustrations/PillarOrbit";
import { SpotRocket, SpotTile } from "@/components/illustrations/spots";
import { Emph, Swoosh } from "@/components/motion/Doodles";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { BookSection } from "@/components/sections/BookSection";
import { LinkCard, PackageMini, PointCard } from "@/components/sections/cards";
import { DarkHero } from "@/components/sections/DarkHero";
import { FaqSection } from "@/components/sections/FaqSection";
import { PathRoute } from "@/components/sections/PathRoute";
import { ArrowLink, SectionHeading } from "@/components/sections/primitives";
import { ResultsBand } from "@/components/sections/ResultsBand";
import { Testimonials } from "@/components/sections/Testimonials";
import { Button } from "@/components/ui/button";
import { homeFaqs } from "@/lib/content/faq";
import { industries } from "@/lib/content/industries";
import { packageBySlug, packages } from "@/lib/content/packages";
import { processSteps, reasons } from "@/lib/content/process";
import { pillarShortName, pillars, serviceBySlug } from "@/lib/content/services";
import { solutions } from "@/lib/content/solutions";
import { testimonials } from "@/lib/content/testimonials";
import { caseStudies } from "@/lib/content/work";
import { priceText, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: siteConfig.title },
  alternates: { canonical: "/" },
};

/** The promises in the plan, shown under the hero buttons. */
const PROMISES = ["One team for marketing, technology and AI", "Hours that overlap with the US, UK and Australia", "You own all the work"];

export default function HomePage() {
  const pains = solutions.filter((s) => s.slug !== "team-without-hiring");
  const paid = packages.filter((p) => p.billing !== "free");
  const audit = packageBySlug("growth-audit");
  const anyPrice = paid.some((p) => priceText(p.slug, p.billing).known);
  const teams = serviceBySlug("dedicated-teams");
  const { badges } = siteConfig;

  return (
    <>
<<<<<<< HEAD
      <DarkHero
        eyebrow="Marketing, sales, websites, apps and AI"
        eyebrowIcon={SpotRocket}
        title={
          <>
            We help businesses get more leads, more sales and{" "}
            <Emph tone="dark" underline={false}>
              better <Swoosh>technology</Swoosh>
            </Emph>
          </>
        }
        lead="From marketing to apps to AI: one team that plans, builds and improves the way you win customers, and reports on it in plain English."
        primary={{ label: "Book a Free Growth Audit", href: "/growth-audit" }}
        secondary={{ label: "See our work", href: "/work" }}
      >
        {/* On phones a left-aligned column, centred as a block; from sm, centred rows. */}
        <ul className="mx-auto flex w-fit flex-col items-start gap-x-6 gap-y-2.5 text-[0.9375rem] text-white/85 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:justify-center">
          {PROMISES.map((p) => (
            <li key={p} className="flex items-center gap-2">
              <span className="grid size-5 shrink-0 place-items-center rounded-full bg-gold-400 text-night-950">
                <Check className="size-3" strokeWidth={3} aria-hidden />
              </span>
              {p}
            </li>
          ))}
        </ul>
        {/* Profiles and listings the owner genuinely holds, each a link to the public proof. */}
        {badges.length > 0 && (
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
            <p id="hero-badges" className="text-sm font-semibold text-white/70">
              Find us on
            </p>
            <ul aria-labelledby="hero-badges" className="flex flex-wrap justify-center gap-2">
              {badges.map((b) => (
                <li key={b.href}>
                  <a
                    href={b.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center rounded-full border border-white/15 px-4 text-sm font-semibold text-white/80 transition-colors outline-none hover:bg-white/10 hover:text-white focus-visible:ring-[3px] focus-visible:ring-white/40"
                  >
                    {b.name}
                    <span className="sr-only"> (opens a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </DarkHero>

      {/* 2. Pain points, each leading to its solution page. */}
      <section aria-labelledby="pains-heading" className="section-y bg-background">
        <div className="container-site">
          <SectionHeading
            id="pains-heading"
            eyebrow="Sound familiar?"
            note="start with the problem"
            title={
              <>
                What&apos;s holding <Emph>you back?</Emph>
              </>
            }
            lead="Pick the one that sounds most like you. Each page explains why it happens and how we fix it."
          />
          <Stagger className="mt-12 grid gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
            {pains.map((s) => (
              <StaggerItem key={s.slug}>
                <LinkCard href={`/solutions/${s.slug}`} icon={s.icon} tone={s.tone} title={`“${s.quote}”`} body={s.short} cta="See how we fix it" />
              </StaggerItem>
            ))}
          </Stagger>
          <div className="mt-10 flex justify-center">
            <ArrowLink href="/solutions">See all solutions</ArrowLink>
=======
      <Hero />
      <FactStrip />
      <TryIt />
      <PathRoute />
      <FeatureTabs />
      <RecordSection className="bg-background" />
      <ScoresBand />
      <AudienceCards />
      <PricingTeaser />
      <StraightAnswers className="bg-mist-100" />

      <section aria-labelledby="faq-heading" className="section-y bg-white">
        <div className="container-site grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading
              id="faq-heading"
              align="left"
              title={
                <>
                  Questions <Emph>people ask</Emph>
                </>
              }
              lead="Short, honest answers. You'll find more on the FAQ page."
            />
            <ArrowLink href="/faq" className="mt-6">
              Read all the questions
            </ArrowLink>
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
          </div>
        </div>
      </section>

      {/* 3. The six pillars. */}
      {/* overflow-x-clip: the turning rings of the drawing must not widen the page on phones. */}
      <section aria-labelledby="pillars-heading" className="section-y overflow-x-clip bg-white">
        <div className="container-site grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <SectionHeading
              id="pillars-heading"
              eyebrow="Services"
              align="left"
              title={
                <>
                  Six services, <Emph>one team</Emph>
                </>
              }
              lead="Marketing, sales and technology, planned together. Start with one and add others as you grow."
            />
            <ul className="mt-8 grid gap-1 sm:grid-cols-2">
              {pillars.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="group flex items-center gap-3 rounded-2xl p-2.5 outline-none hover:bg-mist-50 focus-visible:ring-[3px] focus-visible:ring-ring/60"
                  >
                    <SpotTile icon={s.icon} tone={s.tone} size="md" className="transition-transform group-hover:-rotate-6 motion-reduce:transition-none" />
                    <span className="min-w-0">
                      <span className="block font-semibold text-night-950 group-hover:text-brand-700">{s.name}</span>
                      <span className="block text-[0.8125rem] leading-snug text-night-500">{s.short}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[0.9375rem] text-night-600">
              Need people rather than a project?{" "}
              <Link href={`/services/${teams.slug}`} className="font-semibold text-brand-700 underline decoration-brand-700/25 decoration-2 underline-offset-4 hover:decoration-brand-600">
                {teams.name}
              </Link>
            </p>
          </div>
          {/* A picture only: the list beside it already links to the six services. */}
          <Reveal>
            <PillarOrbit
              pillars={pillars.map((p) => ({ label: p.name, short: pillarShortName[p.slug], href: `/services/${p.slug}`, icon: <p.icon /> }))}
              core="One team"
              note="six services"
              label="Our six services"
              interactive={false}
            />
          </Reveal>
        </div>
      </section>

      {/* 4. How we work. */}
      <PathRoute
        note="how we work"
        title={
          <>
            Four steps, <Emph tone="dark">start to finish</Emph>
          </>
        }
        lead="Every engagement follows the same path, so you always know what happens next and what it costs."
        stops={processSteps.map(({ icon: Icon, ...s }) => ({ ...s, icon: <Icon /> }))}
        edgeClassName="text-white"
        link={{ label: "More about how we work", href: "/how-we-work" }}
      />

      {/* 5. Results. */}
      <ResultsBand studies={caseStudies} />

      {/* 6. Packages. */}
      <section aria-labelledby="packages-heading" className="section-y bg-mist-100">
        <div className="container-site">
          <SectionHeading
            id="packages-heading"
            eyebrow="Packages"
            title={
              <>
                Clear packages <Emph>to start from</Emph>
              </>
            }
            lead={
              anyPrice
                ? "Starting prices are in US dollars. Every piece of work gets a written proposal before it starts."
                : "Every piece of work gets a written proposal with the scope, timeline and price before it starts."
            }
          />
          <Reveal className="mt-12 sm:mt-14">
            <div className="bg-deep relative isolate grid items-center gap-6 overflow-hidden rounded-3xl p-6 text-white sm:p-8 lg:grid-cols-[auto_1fr_auto] lg:gap-8">
              <div aria-hidden className="bg-glow pointer-events-none absolute inset-0 -z-10 opacity-80" />
              <SpotTile icon={audit.icon} tone="white" size="xl" />
              <div>
                <p className="text-sm font-semibold text-gold-300">Free · the easiest place to start</p>
                <h3 className="mt-1 font-display text-display-4 font-bold">{audit.name}</h3>
                <p className="mt-2 max-w-2xl text-[0.9375rem] leading-relaxed text-white/80">{audit.summary}</p>
              </div>
              <Button asChild size="lg" variant="gold">
                <Link href="/growth-audit">Book your free audit</Link>
              </Button>
            </div>
          </Reveal>
          <Stagger className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {paid.map((p) => (
              <StaggerItem key={p.slug}>
                <PackageMini pkg={p} />
              </StaggerItem>
            ))}
          </Stagger>
          <div className="mt-10 flex justify-center">
            <ArrowLink href="/packages">Compare the packages</ArrowLink>
          </div>
        </div>
      </section>

      {/* 7. Industries. */}
      <section aria-labelledby="industries-heading" className="section-y bg-background">
        <div className="container-site">
          <SectionHeading
            id="industries-heading"
            eyebrow="Industries"
            title={
              <>
                Sectors <Emph>we serve</Emph>
              </>
            }
          />
          <Stagger className="mt-12 grid gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((i) => (
              <StaggerItem key={i.slug}>
                <LinkCard href={`/industries/${i.slug}`} icon={i.icon} tone={i.tone} title={i.name} body={i.short} cta="See how we help" />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* 8. Why Vyomarg. */}
      <section aria-labelledby="why-heading" className="section-y bg-white">
        <div className="container-site">
          <SectionHeading
            id="why-heading"
            eyebrow={`Why ${siteConfig.name}`}
            note="what you can count on"
            title={
              <>
                Built around <Emph>how you work</Emph>
              </>
            }
          />
          <Stagger className="mt-12 grid gap-4 sm:mt-14 md:grid-cols-2 xl:grid-cols-4">
            {reasons.map((r) => (
              <StaggerItem key={r.title}>
                <PointCard icon={r.icon} tone={r.tone} title={r.title} body={r.body} tint="background" />
              </StaggerItem>
            ))}
          </Stagger>
          <div className="mt-10 flex justify-center">
            <ArrowLink href="/about">About {siteConfig.name}</ArrowLink>
          </div>
        </div>
      </section>

      {/* 9. Testimonials: shown only when there are real ones. */}
      <Testimonials items={testimonials} className="bg-mist-100" />

      {/* 10. FAQ. */}
      <FaqSection id="home-faq-heading" items={homeFaqs} schema={false} className="bg-background" />

      {/* 11. The final call to action, with the booking calendar. */}
      <BookSection
        kind="audit"
        note="It's free"
        title={
          <>
            Let&apos;s find your <Emph tone="dark">next step</Emph>
          </>
        }
        lead="Book a Free Growth Audit. We look at how you win customers today and suggest where to start."
        edgeClassName="text-background"
      />
    </>
  );
}

