import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";

import { SpotTelescope } from "@/components/illustrations/spots";
import { Emph, HeadlineText } from "@/components/motion/Doodles";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { PointCard } from "@/components/sections/cards";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/sections/primitives";
import { CaseStudyCard } from "@/components/sections/ResultsBand";
import { Button } from "@/components/ui/button";
import { serviceBySlug } from "@/lib/content/services";
import { caseStudies, portfolio, type PortfolioItem } from "@/lib/content/work";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

/** Until a client agrees to a case study, the page explains what one will show instead of promising numbers. */
const hasStudies = caseStudies.length > 0;

export const metadata: Metadata = pageMetadata({
  title: "Our work: case studies and portfolio",
  description: hasStudies
    ? "Case studies from our lead generation, marketing, website, app and AI work, published with our clients' permission and with numbers we can show you."
    : "Our case studies: published only with our clients' permission, showing the starting point, what we did, the numbers that changed and how long it took.",
  path: "/work",
});

/** What every case study on this page sets out. */
const SHOWS = [
  { title: "The starting point", body: "What the business sold, who to, and what wasn't working." },
  { title: "What we did", body: "The services and the plan, in plain English, with the tools we used." },
  { title: "The numbers", body: "What changed, measured the same way before and after." },
  { title: "How long it took", body: "From the first call to the results, step by step." },
];

export default function WorkPage() {
  const { upwork, clutch } = siteConfig.social;
  const reviews = [
    upwork && { label: "Read our Upwork reviews", href: upwork },
    clutch && { label: "Read our Clutch reviews", href: clutch },
  ].filter((r) => !!r);

  const reviewLinks = reviews.length > 0 && (
    <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
      {reviews.map((r) => (
        <Button key={r.href} asChild variant="outline" size="lg">
          <a href={r.href} target="_blank" rel="noopener noreferrer">
            {r.label}
            <span className="sr-only"> (opens a new tab)</span>
          </a>
        </Button>
      ))}
    </div>
  );

  return (
    <>
      <PageHero
        tone="mist"
        eyebrow="Our Work"
        eyebrowIcon={SpotTelescope}
        title={
          hasStudies ? (
            <HeadlineText text="Case studies," emph="with real numbers" />
          ) : (
            <>
              How we show <Emph>our work</Emph>
            </>
          )
        }
        lead="We publish a case study only with our client's permission, and only with numbers we can show you."
        primary={{ label: "Book a call", href: "/book" }}
        secondary={{ label: "See our services", href: "/services" }}
      />

      {(hasStudies || reviews.length > 0) && (
        <section aria-labelledby="studies-heading" className="section-y-sm bg-background">
          <div className="container-site">
            <h2 id="studies-heading" className="sr-only">
              {hasStudies ? "Case studies" : "Reviews"}
            </h2>
            {hasStudies && (
              <Stagger className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {caseStudies.map((study) => (
                  <StaggerItem key={study.slug}>
                    <CaseStudyCard study={study} />
                  </StaggerItem>
                ))}
              </Stagger>
            )}
            {reviewLinks && <div className={hasStudies ? "mt-10" : undefined}>{reviewLinks}</div>}
          </div>
        </section>
      )}

      {portfolio.length > 0 && (
        <section aria-labelledby="portfolio-heading" className="section-y bg-mist-100">
          <div className="container-site">
            <SectionHeading
              id="portfolio-heading"
              eyebrow="Portfolio"
              title={
                <>
                  A selection <Emph>of our work</Emph>
                </>
              }
              lead="Shown here with our clients' permission."
            />
            <Stagger className="mt-12 grid gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
              {portfolio.map((item) => (
                <StaggerItem key={item.title}>
                  <PortfolioCard item={item} />
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}

      <section aria-labelledby="shows-heading" className="section-y bg-white">
        <div className="container-site">
          <SectionHeading
            id="shows-heading"
            eyebrow="What each case study shows"
            title={<HeadlineText text="The whole story," emph="not just the result" />}
            lead={
              hasStudies
                ? undefined
                : "Each case study we publish will cover these four things."
            }
          />
          <Stagger className="mt-12 grid gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
            {SHOWS.map((s) => (
              <StaggerItem key={s.title}>
                <PointCard title={s.title} body={s.body} tint="background" />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

/** One portfolio piece: a screenshot if there is one, what it is, and a link to the live work. */
function PortfolioCard({ item }: { item: PortfolioItem }) {
  const service = serviceBySlug(item.service);
  return (
    <article className="group relative flex h-full flex-col rounded-3xl border border-mist-200 bg-white p-4 transition-[transform,box-shadow,border-color] duration-300 focus-within:border-brand-400 hover:-translate-y-1 hover:shadow-card motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-5">
      {item.image && (
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-mist-200 bg-mist-100">
          <Image src={item.image} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover object-top" />
        </div>
      )}
      <div className="flex flex-1 flex-col px-2 pt-5 pb-2">
        <p className="text-[0.8125rem] font-semibold text-brand-700">{service.name}</p>
        <h3 className="mt-1 font-display text-[1.1875rem] leading-tight font-bold text-night-950">
          {item.href ? (
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="outline-none after:absolute after:inset-0 after:rounded-3xl focus-visible:after:ring-[3px] focus-visible:after:ring-ring/60"
            >
              {item.title}
              <span className="sr-only"> (opens a new tab)</span>
            </a>
          ) : (
            item.title
          )}
        </h3>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-night-600">{item.type}</p>
        {item.href && (
          <span aria-hidden className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[0.9375rem] font-semibold text-brand-700">
            See it live
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        )}
      </div>
    </article>
  );
}
