import { SpotTile } from "@/components/illustrations/spots";
import { Emph } from "@/components/motion/Doodles";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { measures } from "@/lib/content/process";
import type { CaseStudy } from "@/lib/content/work";
import { cn } from "@/lib/utils";

import { ArrowLink, SectionHeading } from "./primitives";

/**
 * Results. With real case studies, shows them. Until there are some, says so
 * and shows what every engagement reports on: never placeholder numbers.
 */
export function ResultsBand({
  id = "results-heading",
  studies,
  title,
  className,
}: {
  id?: string;
  studies: CaseStudy[];
  title?: React.ReactNode;
  className?: string;
}) {
  if (studies.length > 0) {
    return (
      <section aria-labelledby={id} className={cn("section-y bg-white", className)}>
        <div className="container-site">
          <SectionHeading id={id} eyebrow="Results" title={title ?? <>Work that <Emph>moved the numbers</Emph></>} />
          <Stagger className="mt-12 grid gap-4 sm:mt-14 md:grid-cols-2 lg:grid-cols-3">
            {studies.slice(0, 3).map((study) => (
              <StaggerItem key={study.slug}>
                <CaseStudyCard study={study} />
              </StaggerItem>
            ))}
          </Stagger>
          <div className="mt-10 flex justify-center">
            <ArrowLink href="/work">See our work</ArrowLink>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby={id} className={cn("section-y bg-white", className)}>
      <div className="container-site">
        <SectionHeading
          id={id}
          eyebrow="Results"
          note="what we measure"
          title={
            title ?? (
              <>
                The numbers <Emph>we report on</Emph>
              </>
            )
          }
          lead="Before we start, we agree the numbers that matter for your work. Then you see them in every report. We'll publish case studies here, with our clients' permission and numbers we can show you."
        />
        <Stagger className="mt-12 grid gap-4 sm:mt-14 md:grid-cols-2 xl:grid-cols-4">
          {measures.map((m, i) => (
            <StaggerItem key={m.title}>
              <div className="flex h-full flex-col items-start rounded-3xl border border-mist-200 bg-background p-6">
                <SpotTile icon={m.icon} tone={(["mist", "gold", "blush", "mist"] as const)[i % 4]} size="lg" />
                <h3 className="mt-5 font-display text-[1.1875rem] leading-tight font-bold text-night-950">{m.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-night-600">{m.body}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <article className="relative flex h-full flex-col rounded-3xl border border-mist-200 bg-white p-6 sm:p-7">
      <p className="text-[0.8125rem] font-semibold text-brand-700">{study.client}</p>
      <h3 className="mt-1 font-display text-display-4 font-bold text-night-950">{study.title}</h3>
      <p className="mt-2 text-[0.9375rem] leading-relaxed text-night-600">{study.summary}</p>
      {study.results.length > 0 && (
        <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-mist-200 pt-5">
          {study.results.slice(0, 3).map((r) => (
            // The label comes first for screen readers; the number shows on top.
            <div key={r.label} className="flex flex-col-reverse">
              <dt className="mt-1 text-xs leading-snug text-night-600">{r.label}</dt>
              <dd className="font-display text-display-4 font-bold text-brand-700">{r.value}</dd>
            </div>
          ))}
        </dl>
      )}
      {study.href && (
        <ArrowLink href={study.href} className="mt-6">
          Read the story<span className="sr-only">: {study.title}</span>
        </ArrowLink>
      )}
    </article>
  );
}
