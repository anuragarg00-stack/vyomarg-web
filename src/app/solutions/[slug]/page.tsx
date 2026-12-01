import { Info } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { SpotTile } from "@/components/illustrations/spots";
import { HeadlineText } from "@/components/motion/Doodles";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Visual } from "@/components/product/Visual";
import { CtaBand } from "@/components/sections/CtaBand";
import { FeatureCards } from "@/components/sections/FeatureCards";
import { FeatureSplit } from "@/components/sections/FeatureSplit";
import { PageHero } from "@/components/sections/PageHero";
import { SampleNote, SectionHeading, type PanelTone } from "@/components/sections/primitives";
import { featureBySlug } from "@/lib/content/features";
import { solutionBySlug, solutions } from "@/lib/content/solutions";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return solutions.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const solution = solutionBySlug((await params).slug);
  if (!solution) return {};
  return pageMetadata({ title: solution.seoTitle, description: solution.seoDescription, path: `/solutions/${solution.slug}` });
}

const TONES: PanelTone[] = ["ice", "clay"];
const TILES = ["ice", "clay", "peach"] as const;

export default async function SolutionPage({ params }: Props) {
  const solution = solutionBySlug((await params).slug);
  if (!solution) notFound();

  return (
    <>
      <PageHero
        tone="clay"
        eyebrow={solution.name}
        eyebrowIcon={solution.icon}
        title={<HeadlineText {...solution.headline} />}
        lead={solution.intro}
        secondary={{ label: "See how", href: "#how" }}
        visual={<Visual visual={solution.hero} priority />}
      >
        <dl className="mx-auto mt-10 grid max-w-3xl overflow-hidden rounded-3xl border border-clay-200 bg-white text-left sm:grid-cols-3">
          {solution.recipe.map((r) => (
            <div key={r.label} className="border-clay-200 p-5 not-first:border-t sm:not-first:border-t-0 sm:not-first:border-l">
              <dt className="text-sm text-prussian-500">{r.label}</dt>
              <dd className="mt-1 font-semibold text-prussian-950">{r.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-sm text-prussian-600">A good place to start on the Leads screen.</p>
        <SampleNote className="mt-6" />
      </PageHero>

      <section aria-labelledby="problems-heading" className="section-y-sm bg-background">
        <div className="container-site">
          <SectionHeading id="problems-heading" eyebrow="Sound familiar?" title="What slows you down" />
          <Stagger className="mt-12 grid gap-4 md:grid-cols-3">
            {solution.problems.map((p, i) => (
              <StaggerItem key={p.title}>
                <div className="h-full rounded-3xl border border-ice-200 bg-white p-7">
                  <SpotTile icon={p.icon} size="lg" tone={TILES[i % TILES.length]} />
                  <h3 className="mt-5 font-display text-xl font-bold text-prussian-950">{p.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-prussian-600">{p.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section id="how" aria-label="How Vyomarg helps" className="section-y bg-background">
        <div className="container-site grid gap-20 lg:gap-28">
          {solution.blocks.map((block, i) => {
            const feature = featureBySlug(block.feature);
            return (
              <FeatureSplit
                key={block.title}
                block={block}
                reverse={i % 2 === 1}
                tone={TONES[i % TONES.length]}
                link={feature && { href: `/features/${feature.slug}`, label: `More about ${feature.inText}` }}
              />
            );
          })}
        </div>
      </section>

      <section aria-labelledby="note-heading" className="section-y-sm bg-background">
        <div className="container-site">
          <Reveal className="flex flex-col gap-5 rounded-[2rem] border border-peach-200 bg-peach-50 p-7 sm:flex-row sm:p-10">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-peach-200 text-peach-900">
              <Info className="size-6" aria-hidden />
            </span>
            <div>
              <h2 id="note-heading" className="font-display text-display-4 font-bold text-prussian-950">
                {solution.note.title}
              </h2>
              <p className="mt-3 max-w-3xl text-lead text-prussian-700">{solution.note.body}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="features-heading" className="section-y bg-white">
        <div className="container-site">
          <SectionHeading id="features-heading" title="Features to look at next" />
          <FeatureCards slugs={solution.features} className="mt-12" />
          <Reveal className="mt-14 flex flex-wrap items-center justify-center gap-2">
            <span className="mr-2 text-sm font-medium text-prussian-600">Also for</span>
            {solutions
              .filter((s) => s.slug !== solution.slug)
              .map((s) => (
                <Link
                  key={s.slug}
                  href={`/solutions/${s.slug}`}
                  className="rounded-full border border-ice-300 bg-white px-4 py-2 text-sm font-semibold text-prussian-800 transition-colors outline-none hover:border-royal-400 hover:text-royal-700 focus-visible:ring-[3px] focus-visible:ring-ring/60"
                >
                  {s.name}
                </Link>
              ))}
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
