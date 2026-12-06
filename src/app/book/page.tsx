import type { Metadata } from "next";
import Link from "next/link";

import { SpotSearch, SpotTile } from "@/components/illustrations/spots";
import { Emph } from "@/components/motion/Doodles";
import { Reveal } from "@/components/motion/Reveal";
import { BookSection } from "@/components/sections/BookSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { faqsByQuestion } from "@/lib/content/faq";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Book a call",
  description:
    "Book a call about your marketing, sales, website, app or AI project. Tell us what you're aiming for, and we'll share first ideas and a clear next step.",
  path: "/book",
});

export default function BookPage() {
  return (
    <>
      <BookSection
        id="call"
        as="h1"
        kind="call"
        note="Let's talk"
        title={
          <>
            Book a <Emph tone="dark">call</Emph>
          </>
        }
        lead="Tell us what you're aiming for. We'll listen, ask questions and share first ideas, at a time that suits your time zone."
        className="pt-16 sm:pt-20 lg:pt-24"
      />

      <section aria-labelledby="audit-heading" className="section-y-sm bg-background">
        <div className="container-site">
          <Reveal>
            <div className="flex flex-col items-start gap-5 rounded-3xl border border-mist-200 bg-white p-6 sm:flex-row sm:items-center sm:p-8">
              <SpotTile icon={SpotSearch} tone="gold" size="xl" />
              <div className="flex-1">
                <h2 id="audit-heading" className="font-display text-display-4 font-bold text-night-950">
                  Not sure what you need yet?
                </h2>
                <p className="mt-1.5 leading-relaxed text-night-600">
                  The Free Growth Audit looks at how you win customers today and suggests where to start.
                </p>
              </div>
              <Link
                href="/growth-audit"
                className="inline-flex h-12 items-center rounded-full bg-night-950 px-6 font-semibold text-white outline-none hover:bg-night-800 focus-visible:ring-[3px] focus-visible:ring-ring/60"
              >
                About the audit
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <FaqSection
        id="book-faq-heading"
        items={faqsByQuestion(
          "How do we book a call?",
          "Will your working hours overlap with ours?",
          "Can we have an NDA before we share details?",
          "How can we work with you?",
        )}
        title="Before you book"
        schema={false}
        className="bg-background pt-0 sm:pt-0"
      />
    </>
  );
}
