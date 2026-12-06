import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import type { Faq } from "@/lib/content/types";
import { cn } from "@/lib/utils";

/** FAQ accordion, plus FAQPage structured data so search engines can read the answers. */
export function FaqList({
  items,
  className,
  withSchema = true,
}: {
  items: readonly Faq[];
  className?: string;
  withSchema?: boolean;
}) {
  return (
    <>
      <Accordion
        type="single"
        collapsible
        className={cn("rounded-3xl border border-mist-200 bg-white px-5 sm:px-7", className)}
      >
        {items.map((f) => (
          <AccordionItem key={f.q} value={f.q}>
            <AccordionTrigger>{f.q}</AccordionTrigger>
            <AccordionContent>{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      {withSchema && <FaqSchema items={items} />}
    </>
  );
}

export function FaqSchema({ items }: { items: readonly Faq[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}
