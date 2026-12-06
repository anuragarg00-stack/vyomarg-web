import { ArrowLeft, Clock, Lightbulb } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { SpotTile } from "@/components/illustrations/spots";
import { CtaBand } from "@/components/sections/CtaBand";
import { ArrowLink } from "@/components/sections/primitives";
import { getArticle, insights } from "@/lib/content/insights";
import { serviceBySlug } from "@/lib/content/services";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { formatDate } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return insights.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = getArticle((await params).slug);
  if (!article) return {};
  const base = pageMetadata({ title: article.seoTitle ?? article.title, description: article.description, path: `/insights/${article.slug}` });
  return { ...base, openGraph: { ...base.openGraph, type: "article", publishedTime: article.published } };
}

export default async function ArticlePage({ params }: Props) {
  const article = getArticle((await params).slug);
  if (!article) notFound();
  const service = serviceBySlug(article.service);
  const others = insights.filter((a) => a.slug !== article.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.published,
    mainEntityOfPage: `${siteConfig.url}/insights/${article.slug}`,
    author: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    publisher: { "@type": "Organization", name: siteConfig.name, logo: { "@type": "ImageObject", url: `${siteConfig.url}/icons/icon-512.png` } },
  };

  return (
    <>
      <article className="bg-background pt-32 pb-20 sm:pt-36 lg:pt-44">
        <div className="container-site max-w-3xl">
          <Link
            href="/insights"
            className="inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-brand-700 outline-none hover:text-brand-600 focus-visible:ring-[3px] focus-visible:ring-ring/60"
          >
            <ArrowLeft className="size-4" aria-hidden /> All insights
          </Link>
          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-night-500">
            <span className="rounded-full bg-brand-100 px-2.5 py-0.5 font-semibold text-brand-800">{article.category}</span>
            <time dateTime={article.published}>{formatDate(article.published)}</time>
            <span className="inline-flex items-center gap-1">
              <Clock className="size-3.5" aria-hidden /> {article.minutes} min read
            </span>
          </p>
          <h1 className="mt-4 font-display text-display-2 font-bold text-night-950">{article.title}</h1>
          <p className="mt-6 text-lead text-night-700">{article.intro}</p>

          {article.sections.map((s) => (
            <section key={s.heading} className="mt-12">
              <h2 className="font-display text-display-4 font-bold text-night-950">{s.heading}</h2>
              {s.paragraphs.map((p) => (
                <p key={p.slice(0, 40)} className="mt-4 text-[1.0625rem] leading-[1.75] text-night-700">
                  {p}
                </p>
              ))}
              {s.list && (
                <ul className="mt-4 grid list-disc gap-2 pl-6 text-[1.0625rem] leading-[1.7] text-night-700 marker:text-brand-500">
                  {s.list.map((item) => (
                    <li key={item.slice(0, 40)}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <aside aria-label="The takeaway" className="mt-14 rounded-3xl border border-gold-100 bg-gold-50 p-6 sm:p-8">
            <p className="flex items-center gap-2 font-display text-[1.1875rem] font-bold text-night-950">
              <Lightbulb className="size-5 text-gold-700" aria-hidden /> The takeaway
            </p>
            <p className="mt-3 leading-relaxed text-night-800">{article.takeaway}</p>
          </aside>

          <div className="mt-10 flex flex-col gap-5 rounded-3xl border border-mist-200 bg-white p-6 sm:flex-row sm:items-center sm:p-7">
            <SpotTile icon={service.icon} tone={service.tone} size="lg" />
            <div className="flex-1">
              <p className="text-sm text-night-500">Related service</p>
              <p className="font-display text-[1.1875rem] font-bold text-night-950">{service.name}</p>
              <p className="mt-1 text-[0.9375rem] text-night-600">{service.short}</p>
            </div>
            <ArrowLink href={`/services/${service.slug}`}>{`See ${service.name}`}</ArrowLink>
          </div>

          {others.length > 0 && (
            <nav aria-label="More insights" className="mt-14 border-t border-mist-200 pt-10">
              <h2 className="font-display text-display-4 font-bold text-night-950">Read next</h2>
              <ul className="mt-5 grid gap-3">
                {others.map((a) => (
                  <li key={a.slug}>
                    <ArrowLink href={`/insights/${a.slug}`}>{a.title}</ArrowLink>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CtaBand />
    </>
  );
}
