import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { SpotTile } from "@/components/illustrations/spots";
import { Emph, HeadlineText } from "@/components/motion/Doodles";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { BookSection } from "@/components/sections/BookSection";
import { LinkCard, PackageCard } from "@/components/sections/cards";
import { FaqSection } from "@/components/sections/FaqSection";
import { HeroEmblem } from "@/components/sections/HeroEmblem";
import { PageHero } from "@/components/sections/PageHero";
import { ArrowLink, SectionHeading } from "@/components/sections/primitives";
import { packageBySlug } from "@/lib/content/packages";
import { serviceBySlug } from "@/lib/content/services";
import { getSolution, solutions } from "@/lib/content/solutions";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const solution = getSolution((await params).slug);
  if (!solution) return {};
  return pageMetadata({ title: solution.seoTitle, description: solution.seoDescription, path: `/solutions/${solution.slug}` });
}

export default async function SolutionPage({ params }: Props) {
  const solution = getSolution((await params).slug);
  if (!solution) notFound();

  const pkg = packageBySlug(solution.package);
  const isAudit = pkg.slug === "growth-audit";
  const others = solutions.filter((s) => s.slug !== solution.slug);
  const servicesUsed = [...new Set(solution.approach.map((a) => a.service))].map(serviceBySlug);

  return (
    <>
      <PageHero
        layout="split"
        tone={solution.tone}
        eyebrow={solution.name}
        eyebrowIcon={solution.icon}
        title={<HeadlineText {...solution.headline} />}
        lead={solution.intro}
        primary={{ label: "Book a Free Growth Audit", href: "#book-form" }}
        secondary={{ label: "How we fix it", href: "#approach" }}
        visual={<HeroEmblem icon={solution.icon} quote={solution.quote} chips={servicesUsed.map((s) => s.name)} />}
      />

      <section aria-labelledby="problem-heading" className="section-y-sm bg-background">
        <div className="container-site">
          <Reveal className="mx-auto flex max-w-3xl flex-col items-start gap-4">
            <span className="inline-flex rounded-full bg-blush-100 px-3 py-1 text-[0.8125rem] font-semibold text-blush-900">The problem</span>
            <h2 id="problem-heading" className="font-display text-display-3 font-bold text-night-950">
              {solution.problem.title}
            </h2>
            {solution.problem.body.map((p) => (
              <p key={p.slice(0, 32)} className="text-lead text-night-600">
                {p}
              </p>
            ))}
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="causes-heading" className="section-y bg-white">
        <div className="container-site">
          <SectionHeading
            id="causes-heading"
            eyebrow="Why it happens"
            title={
              <>
                It&apos;s usually <Emph>one of these</Emph>
              </>
            }
          />
          <Stagger className="mt-12 grid gap-4 sm:mt-14 sm:grid-cols-2">
            {solution.causes.map((cause, i) => (
              <StaggerItem key={cause.title}>
                <div className="flex h-full gap-5 rounded-3xl border border-mist-200 bg-background p-6 sm:p-7">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-blush-100 font-display text-lg font-bold text-blush-900">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-[1.1875rem] leading-tight font-bold text-night-950">{cause.title}</h3>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-night-600">{cause.body}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section id="approach" aria-labelledby="approach-heading" className="section-y bg-mist-100">
        <div className="container-site">
          <SectionHeading
            id="approach-heading"
            eyebrow="How we fix it"
            note="step by step"
            title={
              <>
                What we <Emph>do about it</Emph>
              </>
            }
          />
          <ol className="mx-auto mt-12 grid max-w-4xl gap-4 sm:mt-14">
            {solution.approach.map((step, i) => {
              const service = serviceBySlug(step.service);
              return (
                <li key={step.title}>
                  <Reveal delay={i * 0.05}>
                    <div className="relative flex flex-col gap-5 rounded-3xl border border-mist-200 bg-white p-6 sm:flex-row sm:items-start sm:p-7">
                      <span className="grid size-12 shrink-0 place-items-center rounded-full border-[3px] border-night-950 bg-gold-400 font-display text-lg font-bold text-night-950 shadow-[3px_4px_0_var(--color-night-950)]">
                        {i + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-display text-display-4 font-bold text-night-950">{step.title}</h3>
                        <p className="mt-2 leading-relaxed text-night-600">{step.body}</p>
                        <Link
                          href={`/services/${service.slug}`}
                          className="mt-4 inline-flex items-center gap-2 rounded-full bg-mist-100 py-1 pr-3.5 pl-1 text-sm font-semibold text-night-800 outline-none hover:bg-mist-200 focus-visible:ring-[3px] focus-visible:ring-ring/60"
                        >
                          <SpotTile icon={service.icon} tone="white" size="xs" className="rounded-full" />
                          {service.name}
                        </Link>
                      </div>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section aria-labelledby="package-heading" className="section-y bg-background">
        <div className="container-site grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="flex flex-col items-start gap-6">
            {/* When the package is the Free Growth Audit itself, the card beside this says so: don't repeat it. */}
            <SectionHeading
              id="package-heading"
              eyebrow={isAudit ? "Your first step" : "Where to start"}
              align="left"
              title={
                isAudit ? (
                  <>
                    Where to <Emph>start</Emph>
                  </>
                ) : (
                  <>
                    A package <Emph>made for this</Emph>
                  </>
                )
              }
              lead={`Every piece of work gets a written proposal with the scope, timeline and price before it starts.${isAudit ? "" : " Not sure yet? Start with the Free Growth Audit."}`}
            />
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              <ArrowLink href="/packages">See all packages</ArrowLink>
              {!isAudit && <ArrowLink href="/growth-audit">About the Free Growth Audit</ArrowLink>}
            </div>
          </div>
          <Reveal delay={0.1}>
            <PackageCard pkg={pkg} featured />
          </Reveal>
        </div>
      </section>

      <FaqSection id="solution-faq-heading" items={solution.faqs} className="bg-white" />

      <BookSection
        kind="audit"
        note="It's free"
        title={<HeadlineText text="Start with a" emph="Free Growth Audit" tone="dark" />}
        lead="We look at how you win customers today and suggest the first step."
        edgeClassName="text-white"
      />

      <section aria-labelledby="others-heading" className="section-y bg-background">
        <div className="container-site">
          <SectionHeading
            id="others-heading"
            eyebrow="Other problems we solve"
            title={
              <>
                Something <Emph>else?</Emph>
              </>
            }
          />
          <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((s) => (
              <StaggerItem key={s.slug}>
                <LinkCard href={`/solutions/${s.slug}`} icon={s.icon} tone={s.tone} title={`“${s.quote}”`} body={s.short} cta="See how we help" />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}
