import { ArrowRight, Clock } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { SpotBook } from "@/components/illustrations/spots";
import { Emph } from "@/components/motion/Doodles";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { insights } from "@/lib/content/insights";
import { pageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "Insights: practical guides on growth",
  description:
    "Practical guides on leads, marketing, sales, websites and AI: what to check before you spend more, the rules on cold email, and how to choose a model.",
  path: "/insights",
});

export default function InsightsPage() {
  const articles = [...insights].sort((a, b) => b.published.localeCompare(a.published));
  return (
    <>
      <PageHero
        tone="mist"
        eyebrow="Insights"
        eyebrowIcon={SpotBook}
        title={
          <>
            Practical guides, <Emph>in plain English</Emph>
          </>
        }
        lead="Advice you can use whether or not you work with us: on leads, marketing, sales, websites and AI."
        primary={null}
      />

      <section aria-label="Articles" className="section-y-sm bg-background pt-4 sm:pt-6">
        <div className="container-site">
          <Stagger className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((a) => (
              <StaggerItem key={a.slug}>
                <article className="group relative flex h-full flex-col rounded-3xl border border-mist-200 bg-white p-6 transition-[transform,box-shadow] duration-300 focus-within:border-brand-400 hover:-translate-y-1 hover:shadow-card motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-7">
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.8125rem] text-night-500">
                    <span className="rounded-full bg-brand-100 px-2.5 py-0.5 font-semibold text-brand-800">{a.category}</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="size-3.5" aria-hidden /> {a.minutes} min read
                    </span>
                  </p>
                  <h2 className="mt-4 font-display text-display-4 font-bold text-night-950">
                    <Link
                      href={`/insights/${a.slug}`}
                      className="outline-none after:absolute after:inset-0 after:rounded-3xl focus-visible:after:ring-[3px] focus-visible:after:ring-ring/60"
                    >
                      {a.title}
                    </Link>
                  </h2>
                  <p className="mt-3 mb-6 text-[0.9375rem] leading-relaxed text-night-600">{a.description}</p>
                  <p className="mt-auto flex items-center justify-between text-sm text-night-500">
                    <time dateTime={a.published}>{formatDate(a.published)}</time>
                    <span aria-hidden className="inline-flex items-center gap-1 font-semibold text-brand-700">
                      Read <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
