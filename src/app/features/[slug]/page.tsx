import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { RuleExplorer } from "@/components/demo/RuleExplorer";
import { HorizonEdge, Starfield } from "@/components/illustrations/Sky";
import { SpotTile } from "@/components/illustrations/spots";
import { Emph, HeadlineText, Swoosh } from "@/components/motion/Doodles";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Visual } from "@/components/product/Visual";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqList } from "@/components/sections/FaqList";
import { FeatureCards } from "@/components/sections/FeatureCards";
import { FeatureSplit } from "@/components/sections/FeatureSplit";
import { PageHero } from "@/components/sections/PageHero";
import { SampleNote, SectionHeading, Stage, type PanelTone } from "@/components/sections/primitives";
import { ScoreCards } from "@/components/sections/ScoreCards";
import { featureBySlug, features } from "@/lib/content/features";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return features.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const feature = featureBySlug((await params).slug);
  if (!feature) return {};
  return pageMetadata({ title: feature.seoTitle, description: feature.seoDescription, path: `/features/${feature.slug}` });
}

const TONES: PanelTone[] = ["mist", "gold", "blush"];

export default async function FeaturePage({ params }: Props) {
  const feature = featureBySlug((await params).slug);
  if (!feature) notFound();
  const isScores = feature.slug === "lead-scores";

  return (
    <>
      <PageHero
        eyebrow={feature.name}
        eyebrowIcon={feature.icon}
        tone={feature.tone}
        title={<HeadlineText {...feature.headline} />}
        lead={feature.intro}
        secondary={isScores ? { label: "Try the rules", href: "#rules" } : { label: "How it works", href: "#how-it-works" }}
        visual={
          feature.hero.kind === "screen" ? (
            <Visual visual={feature.hero} priority />
          ) : (
            <Stage tone="white">
              <Visual visual={feature.hero} priority />
            </Stage>
          )
        }
      >
        <SampleNote className="mt-6" />
      </PageHero>

      <section className="section-y-sm bg-background">
        <div className="container-site">
          <Reveal
            className={cn(
              "grid gap-6 rounded-[2rem] border p-7 sm:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12 lg:p-12",
              feature.tone === "gold" && "border-gold-100 bg-gold-50",
              feature.tone === "blush" && "border-blush-100 bg-blush-50",
              feature.tone === "mist" && "border-mist-200 bg-mist-100",
            )}
          >
            <h2 className="font-display text-display-3 font-bold text-night-950">{feature.whatIs.title}</h2>
            <div className="grid gap-4 text-lead text-night-700">
              {feature.whatIs.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {isScores && <ScoreRules />}

      <section id="how-it-works" aria-label="How it works" className="section-y bg-background">
        <div className="container-site grid gap-20 lg:gap-28">
          {feature.blocks.map((block, i) => (
            <FeatureSplit key={block.title} block={block} reverse={i % 2 === 1} tone={TONES[i % TONES.length]} />
          ))}
        </div>
      </section>

      <section aria-labelledby="highlights-heading" className="section-y-sm bg-white">
        <div className="container-site">
          <h2 id="highlights-heading" className="font-display text-display-3 font-bold text-night-950">
            Good to know
          </h2>
          <Stagger className="mt-8 grid gap-4 md:grid-cols-3">
            {feature.highlights.map((h) => (
              <StaggerItem key={h.title}>
                <div className="h-full rounded-3xl border border-mist-200 bg-background p-6 sm:p-7">
                  <SpotTile icon={h.icon} size="lg" tone={feature.tone} />
                  <h3 className="mt-5 font-display text-xl font-bold text-night-950">{h.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-night-600">{h.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="section-y bg-background">
        <div className="container-site grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading id="faq-heading" align="left" title="Common questions" lead={`About ${feature.inText}.`} />
          <FaqList items={feature.faqs} />
        </div>
      </section>

      <section aria-labelledby="related-heading" className="section-y-sm bg-white">
        <div className="container-site">
          <h2 id="related-heading" className="font-display text-display-3 font-bold text-night-950">
            Related features
          </h2>
          <FeatureCards slugs={feature.related} className="mt-8" />
        </div>
      </section>

      <CtaBand />
    </>
  );
}

/** What each score looks for, then the rules that turn them into one recommendation. */
function ScoreRules() {
  return (
    <>
      <section aria-labelledby="four-scores-heading" className="section-y-sm bg-background">
        <div className="container-site">
          <SectionHeading
            id="four-scores-heading"
            title={
              <>
                What each score <Emph>looks for</Emph>
              </>
            }
          />
          <ScoreCards className="mt-12" />
        </div>
      </section>

      <section id="rules" aria-labelledby="rules-heading" className="bg-deep relative isolate overflow-hidden text-white">
        <HorizonEdge className="text-background" />
        <Starfield quiet className="-z-10" />
        <div aria-hidden className="bg-glow pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-2/3 opacity-70" />
        <div className="section-y container-site">
          <SectionHeading
            id="rules-heading"
            tone="dark"
            eyebrow="The rules"
            note="move a slider"
            title={
              <>
                How it picks{" "}
                <br className="max-[379px]:hidden" />
                <Emph tone="dark" underline={false}>
                  the <Swoosh>recommendation</Swoosh>
                </Emph>
              </>
            }
            lead="These are the product's own rules, in order. Start with an example company, or set any scores you like."
          />
          <Reveal y={32} className="mt-12 sm:mt-14">
            <RuleExplorer />
          </Reveal>
        </div>
      </section>
    </>
  );
}
