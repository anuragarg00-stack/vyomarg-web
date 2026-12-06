import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { SpotTile } from "@/components/illustrations/spots";
import { Emph, HeadlineText } from "@/components/motion/Doodles";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { BookSection } from "@/components/sections/BookSection";
import { LinkCard } from "@/components/sections/cards";
import { FaqSection } from "@/components/sections/FaqSection";
import { HeroEmblem } from "@/components/sections/HeroEmblem";
import { PageHero } from "@/components/sections/PageHero";
import { ArrowLink, SectionHeading } from "@/components/sections/primitives";
import { getIndustry, industries } from "@/lib/content/industries";
import { serviceBySlug } from "@/lib/content/services";
import { solutionBySlug } from "@/lib/content/solutions";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const industry = getIndustry((await params).slug);
  if (!industry) return {};
  return pageMetadata({ title: industry.seoTitle, description: industry.seoDescription, path: `/industries/${industry.slug}` });
}

const TONES = ["mist", "gold", "blush"] as const;

export default async function IndustryPage({ params }: Props) {
  const industry = getIndustry((await params).slug);
  if (!industry) notFound();

  const related = industry.solutions.map(solutionBySlug);
  const others = industries.filter((i) => i.slug !== industry.slug);

  return (
    <>
      <PageHero
        layout="split"
        tone={industry.tone}
        eyebrow={industry.name}
        eyebrowIcon={industry.icon}
        title={<HeadlineText {...industry.headline} />}
        lead={industry.intro}
        primary={{ label: "Book a Free Growth Audit", href: "#book-form" }}
        secondary={{ label: "Where we help", href: "#help" }}
        visual={<HeroEmblem icon={industry.icon} chips={industry.help.map((h) => serviceBySlug(h.service).name)} />}
      />

      <section aria-labelledby="challenges-heading" className="section-y bg-background">
        <div className="container-site">
          <SectionHeading
            id="challenges-heading"
            eyebrow="The challenge"
            title={<HeadlineText text="What makes growth hard for" emph={industry.inText} />}
          />
          <Stagger className="mt-12 grid gap-4 sm:mt-14 md:grid-cols-3">
            {industry.challenges.map((c, i) => (
              <StaggerItem key={c.title}>
                <div className="flex h-full flex-col rounded-3xl border border-mist-200 bg-white p-6 sm:p-7">
                  <span className="grid size-11 place-items-center rounded-full bg-blush-100 font-display text-lg font-bold text-blush-900">
                    {i + 1}
                  </span>
                  <h3 className="mt-5 font-display text-[1.1875rem] leading-tight font-bold text-night-950">{c.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-night-600">{c.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section id="help" aria-labelledby="help-heading" className="section-y bg-mist-100">
        <div className="container-site">
          <SectionHeading
            id="help-heading"
            eyebrow="Where we help"
            title={
              <>
                What we <Emph>can do for you</Emph>
              </>
            }
          />
          <Stagger className="mt-12 grid gap-4 sm:mt-14 sm:grid-cols-2">
            {industry.help.map((h, i) => {
              const service = serviceBySlug(h.service);
              return (
                <StaggerItem key={h.title}>
                  <div className="flex h-full flex-col items-start rounded-3xl border border-mist-200 bg-white p-6 sm:p-7">
                    <SpotTile icon={service.icon} tone={TONES[i % TONES.length]} size="lg" />
                    <h3 className="mt-5 font-display text-display-4 font-bold text-night-950">{h.title}</h3>
                    <p className="mt-2 mb-5 leading-relaxed text-night-600">{h.body}</p>
                    <Link
                      href={`/services/${service.slug}`}
                      className="mt-auto inline-flex items-center gap-1.5 rounded-sm text-[0.9375rem] font-semibold text-brand-700 underline decoration-brand-700/25 decoration-2 underline-offset-[6px] outline-none hover:text-brand-600 hover:decoration-brand-600 focus-visible:ring-[3px] focus-visible:ring-ring/60"
                    >
                      {service.name}
                    </Link>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="section-y bg-background">
          <div className="container-site">
            <SectionHeading
              id="related-heading"
              eyebrow="Common problems"
              note="sound familiar?"
              title={
                <>
                  Problems we <Emph>often hear</Emph>
                </>
              }
            />
            <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((s) => (
                <StaggerItem key={s.slug}>
                  <LinkCard href={`/solutions/${s.slug}`} icon={s.icon} tone={s.tone} title={`“${s.quote}”`} body={s.short} cta="See how we help" />
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}

      <FaqSection id="industry-faq-heading" items={industry.faqs} className="bg-white" />

      <BookSection
        kind="audit"
        note="It's free"
        title={<HeadlineText text="Start with a" emph="Free Growth Audit" tone="dark" />}
        lead="We look at how you win customers today, find what's holding you back and suggest the first step."
        edgeClassName="text-white"
      />

      <section aria-labelledby="other-industries-heading" className="section-y-sm bg-background">
        <div className="container-site flex flex-col items-center gap-6 text-center">
          <h2 id="other-industries-heading" className="font-display text-display-4 font-bold text-night-950">
            Other industries we serve
          </h2>
          <ul className="flex flex-wrap justify-center gap-2">
            {others.map((i) => (
              <li key={i.slug}>
                <Link
                  href={`/industries/${i.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-mist-200 bg-white py-1.5 pr-4 pl-1.5 text-[0.9375rem] font-semibold text-night-800 outline-none hover:border-mist-300 hover:bg-mist-50 focus-visible:ring-[3px] focus-visible:ring-ring/60"
                >
                  <SpotTile icon={i.icon} tone={i.tone} size="xs" className="rounded-full" />
                  {i.name}
                </Link>
              </li>
            ))}
          </ul>
          <ArrowLink href="/industries">All industries</ArrowLink>
        </div>
      </section>
    </>
  );
}
