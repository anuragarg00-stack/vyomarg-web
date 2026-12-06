import { Clock } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { SpotTile } from "@/components/illustrations/spots";
import { Emph, HeadlineText } from "@/components/motion/Doodles";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { BookSection } from "@/components/sections/BookSection";
import { PackageCard } from "@/components/sections/cards";
import { FaqSection } from "@/components/sections/FaqSection";
import { HeroEmblem } from "@/components/sections/HeroEmblem";
import { PageHero } from "@/components/sections/PageHero";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { ArrowLink, CheckList, SectionHeading } from "@/components/sections/primitives";
import { CaseStudyCard } from "@/components/sections/ResultsBand";
import { packageBySlug } from "@/lib/content/packages";
import { getService, services } from "@/lib/content/services";
import { solutionBySlug } from "@/lib/content/solutions";
import { caseStudiesFor } from "@/lib/content/work";
import { pageMetadata } from "@/lib/seo";
import { priceText } from "@/lib/site";
import { cn } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

/**
 * Cards per row in "What's included" on wide screens: three or four, whichever
 * leaves the smaller gap in the last row (8 is 4 + 4, 7 is 4 + 3, 5 is 3 + 2).
 * A short last row is centred.
 */
function includedColumns(count: number): 3 | 4 {
  const missing = (cols: number) => (cols - (count % cols)) % cols;
  return missing(4) < missing(3) ? 4 : 3;
}

/** Card widths for a centred, wrapping row: two across from sm, then three or four (the gap is 1rem). */
const INCLUDED_WIDTH: Record<3 | 4, string> = {
  3: "w-full sm:w-[calc((100%_-_1rem)/2)] lg:w-[calc((100%_-_2rem)/3)]",
  4: "w-full sm:w-[calc((100%_-_1rem)/2)] lg:w-[calc((100%_-_3rem)/4)]",
};

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return pageMetadata({ title: service.seoTitle, description: service.seoDescription, path: `/services/${service.slug}` });
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();

  const pkgs = service.packages.map(packageBySlug);
  // Branding and Sales Growth have no package of their own: their price section points to the Free Growth Audit.
  const freeOnly = pkgs.every((p) => p.billing === "free");
  const priced = pkgs.some((p) => p.billing !== "free" && priceText(p.slug, p.billing).known);
  const studies = caseStudiesFor(service.slug);
  const related = service.solutions.map(solutionBySlug);
  const includedWidth = INCLUDED_WIDTH[includedColumns(service.included.length)];

  return (
    <>
      <PageHero
        layout="split"
        tone={service.tone}
        eyebrow={service.name}
        eyebrowIcon={service.icon}
        title={<HeadlineText {...service.headline} />}
        lead={service.intro}
        primary={{ label: "Book a call", href: "#book-form" }}
        secondary={{ label: "See what's included", href: "#included" }}
        visual={<HeroEmblem icon={service.icon} chips={service.included.slice(0, 4).map((i) => i.title)} />}
      />

      {/* The problem it solves, and the problems in the client's own words. */}
      <section aria-labelledby="problem-heading" className="section-y-sm bg-background">
        <div className="container-site grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <Reveal className="flex flex-col items-start gap-4">
            <span className="inline-flex rounded-full bg-blush-100 px-3 py-1 text-[0.8125rem] font-semibold text-blush-900">The problem</span>
            <h2 id="problem-heading" className="font-display text-display-3 font-bold text-night-950">
              {service.problem.title}
            </h2>
            {service.problem.body.map((p) => (
              <p key={p.slice(0, 32)} className="text-lead text-night-600">
                {p}
              </p>
            ))}
          </Reveal>
          {related.length > 0 && (
            <Reveal delay={0.1}>
              <div className="rounded-3xl border border-mist-200 bg-white p-6 sm:p-7">
                <p className="font-hand text-[1.6rem] leading-none font-bold text-spark-600">sound familiar?</p>
                <ul className="mt-4 grid gap-2">
                  {related.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/solutions/${s.slug}`}
                        className="group flex items-center gap-3 rounded-2xl p-2.5 outline-none hover:bg-mist-50 focus-visible:ring-[3px] focus-visible:ring-ring/60"
                      >
                        <SpotTile icon={s.icon} tone={s.tone} size="sm" />
                        <span className="text-[0.9875rem] font-semibold text-night-900 group-hover:text-brand-700">&ldquo;{s.quote}&rdquo;</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      <section id="included" aria-labelledby="included-heading" className="section-y bg-white">
        <div className="container-site">
          <SectionHeading
            id="included-heading"
            eyebrow="What's included"
            title={
              <>
                Everything in <Emph>one service</Emph>
              </>
            }
            lead={`These are the parts of our ${service.inText} service. Your proposal sets out which of them your work includes.`}
          />
          {/* A wrapping row rather than a grid, so a short last row sits in the centre. Cards in a row share its height. */}
          <Stagger className="mt-12 flex flex-wrap justify-center gap-4 sm:mt-14">
            {service.included.map((item, i) => (
              <StaggerItem key={item.title} className={includedWidth}>
                <div className="flex h-full flex-col rounded-3xl border border-mist-200 bg-background p-6">
                  <span className="font-display text-sm font-bold text-brand-600">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 font-display text-[1.1875rem] leading-tight font-bold text-night-950">{item.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-night-600">{item.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section aria-labelledby="process-heading" className="section-y bg-mist-100">
        <div className="container-site">
          <SectionHeading
            id="process-heading"
            eyebrow="The process"
            note="start to finish"
            title={
              <>
                How we <Emph>work with you</Emph>
              </>
            }
          />
          <ProcessSteps steps={service.process} className="mt-12 sm:mt-14" />
          <div className="mt-10 flex justify-center">
            <ArrowLink href="/how-we-work">More about how we work</ArrowLink>
          </div>
        </div>
      </section>

      {service.tools && (
        <section aria-labelledby="tools-heading" className="section-y-sm bg-background">
          <div className="container-site grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <SectionHeading
              id="tools-heading"
              eyebrow="Tools"
              align="left"
              title={
                <>
                  Platforms we <Emph>work with</Emph>
                </>
              }
              lead={service.tools.intro}
            />
            <Reveal>
              <ul className="flex flex-wrap gap-2.5">
                {service.tools.items.map((tool) => (
                  <li
                    key={tool}
                    className="rounded-full border-2 border-night-950 bg-white px-5 py-2.5 font-display text-[1.0625rem] font-bold text-night-950 shadow-[3px_4px_0_var(--color-night-950)]"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>
      )}

      <section aria-labelledby="deliverables-heading" className="section-y bg-white">
        <div className="container-site grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <Reveal className="flex flex-col items-start gap-4">
            <span className="inline-flex rounded-full bg-brand-100 px-3 py-1 text-[0.8125rem] font-semibold text-brand-800">Deliverables</span>
            <h2 id="deliverables-heading" className="font-display text-display-3 font-bold text-night-950">
              What you get, <Emph>and keep</Emph>
            </h2>
            <CheckList items={service.deliverables} className="mt-3" />
            <p className="mt-3 text-[0.9375rem] text-night-600">
              You own everything we make for you. A non-disclosure agreement (NDA) is available on request.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-gold-100 bg-gold-50 p-6 sm:p-8">
              <span className="grid size-12 place-items-center rounded-2xl bg-gold-400 text-night-950">
                <Clock className="size-6" aria-hidden />
              </span>
              <h3 className="mt-5 font-display text-display-4 font-bold text-night-950">{service.timeline.title}</h3>
              <p className="mt-2 leading-relaxed text-night-700">{service.timeline.body}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* One package sits beside the heading; two sit side by side beneath it. */}
      <section id="price" aria-labelledby="price-heading" className="section-y bg-mist-100">
        <div className={cn("container-site grid gap-10 lg:gap-16", pkgs.length === 1 && "items-center lg:grid-cols-[0.9fr_1.1fr]")}>
          <div className="flex flex-col items-start gap-6">
            <SectionHeading
              id="price-heading"
              eyebrow={freeOnly ? "Where to start" : "Starting price"}
              align="left"
              title={
                freeOnly ? (
                  <>
                    Start with <Emph>a free audit</Emph>
                  </>
                ) : (
                  <>
                    Where to <Emph>start</Emph>
                  </>
                )
              }
              lead={
                freeOnly
                  ? "We price this work after a free call. Book a Free Growth Audit and we'll suggest the first step."
                  : priced
                    ? "Prices are in US dollars. Every piece of work gets a written proposal with the scope, timeline and price before it starts."
                    : "Every piece of work gets a written proposal with the scope, timeline and price before it starts."
              }
            />
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              <ArrowLink href="/packages">See all packages</ArrowLink>
              <ArrowLink href="/how-we-work#models">Ways to work with us</ArrowLink>
            </div>
          </div>
          <div className={cn("grid gap-4", pkgs.length > 1 && "md:grid-cols-2")}>
            {pkgs.map((pkg, i) => (
              <Reveal key={pkg.slug} delay={0.1 + i * 0.08}>
                <PackageCard pkg={pkg} featured showService={false} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Shown only once there is real work to show. */}
      {studies.length > 0 && (
        <section aria-labelledby="case-heading" className="section-y-sm bg-background">
          <div className="container-site">
            <SectionHeading
              id="case-heading"
              eyebrow="Case study"
              title={
                <>
                  Our <Emph>work</Emph>
                </>
              }
            />
            <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {studies.slice(0, 3).map((study) => (
                <CaseStudyCard key={study.slug} study={study} />
              ))}
            </div>
          </div>
        </section>
      )}

      <FaqSection
        id="service-faq-heading"
        items={service.faqs}
        title={<HeadlineText text="Questions about" emph={service.inText} />}
        className="bg-white"
      />

      <BookSection
        kind="call"
        note="Let's talk"
        title={<HeadlineText text="Talk to us about" emph={service.inText} tone="dark" />}
        lead="Tell us what you're aiming for. We'll listen, ask questions and share first ideas."
        edgeClassName="text-white"
      />
    </>
  );
}
