import type { Faq } from "@/lib/content/types";
import { cn } from "@/lib/utils";

import { FaqList } from "./FaqList";
import { ArrowLink, SectionHeading } from "./primitives";

/**
 * A heading and a short FAQ list, with a link to the full FAQ page. Pass
 * `schema={false}` when the questions also appear on /faq (the shared groups in
 * faq.ts), so search engines see each question's FAQPage data on one page only.
 */
export function FaqSection({
  id = "faq-heading",
  items,
  title = "Questions people ask",
  lead,
  more = true,
  schema = true,
  className,
}: {
  id?: string;
  items: readonly Faq[];
  title?: React.ReactNode;
  lead?: React.ReactNode;
  more?: boolean;
  /** Add FAQPage structured data for these questions. */
  schema?: boolean;
  className?: string;
}) {
  if (items.length === 0) return null;
  return (
    <section aria-labelledby={id} className={cn("section-y bg-background", className)}>
      <div className="container-site grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="flex flex-col items-start gap-6">
          <SectionHeading id={id} eyebrow="FAQ" align="left" title={title} lead={lead} />
          {more && <ArrowLink href="/faq">See all questions</ArrowLink>}
        </div>
        <FaqList items={items} withSchema={schema} />
      </div>
    </section>
  );
}
