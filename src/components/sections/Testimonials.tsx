import { Quote } from "lucide-react";

import { Emph } from "@/components/motion/Doodles";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import type { Testimonial } from "@/lib/content/testimonials";
import { cn } from "@/lib/utils";

import { SectionHeading } from "./primitives";

/** Real testimonials, word for word. With none, the section isn't shown at all. */
export function Testimonials({ items, className }: { items: Testimonial[]; className?: string }) {
  if (items.length === 0) return null;
  return (
    <section aria-labelledby="testimonials-heading" className={cn("section-y", className)}>
      <div className="container-site">
        <SectionHeading
          id="testimonials-heading"
          eyebrow="Testimonials"
          title={
            <>
              In our <Emph>clients&apos; words</Emph>
            </>
          }
        />
        <Stagger className="mt-12 grid gap-4 sm:mt-14 md:grid-cols-2 lg:grid-cols-3">
          {items.map((t) => (
            <StaggerItem key={t.quote}>
              <figure className="flex h-full flex-col rounded-3xl border border-mist-200 bg-white p-6 sm:p-7">
                <Quote className="size-8 text-gold-400" aria-hidden />
                <blockquote className="mt-4 leading-relaxed text-night-800">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-6 border-t border-mist-200 pt-4 text-sm">
                  <span className="block font-semibold text-night-950">{t.name}</span>
                  <span className="block text-night-600">{t.role}</span>
                  {t.source && (
                    <a
                      href={t.source.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block font-semibold text-brand-700 underline underline-offset-4 hover:text-brand-600"
                    >
                      {t.source.label}
                      <span className="sr-only"> (opens a new tab)</span>
                    </a>
                  )}
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
