import { TriangleAlert } from "lucide-react";
import Link from "next/link";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { bookingProvider, siteConfig } from "@/lib/site";

/**
 * The companies behind the booking calendars (general calls and the Free
 * Growth Audit), each named once: ["Calendly"], say. Empty when no calendar
 * is set up.
 */
export const calendarProviders: string[] = [
  ...new Set([siteConfig.bookingUrl, siteConfig.auditBookingUrl].filter(Boolean).map((url) => bookingProvider(url))),
];

export type LegalSection = {
  heading: string;
  paragraphs?: React.ReactNode[];
  list?: React.ReactNode[];
  /** Text after the list: one paragraph, or an array of paragraphs. */
  after?: React.ReactNode;
};

/** A link inside legal text. */
export function LegalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="font-medium text-brand-700 underline underline-offset-4 hover:text-brand-600">
      {children}
    </Link>
  );
}

const paragraph = "mt-4 text-[1.0625rem] leading-[1.75] text-night-700";

/** A plain, readable legal page. `draft` says that the text still awaits legal review. */
export function LegalPage({
  title,
  intro,
  sections,
  updated,
  draft = true,
}: {
  title: string;
  intro: React.ReactNode;
  sections: LegalSection[];
  /** When the text last changed, like "30 November 2026". */
  updated: string;
  draft?: boolean;
}) {
  return (
    <article className="bg-background pt-32 pb-24 sm:pt-36 lg:pt-44">
      <div className="container-site max-w-3xl">
        <h1 className="font-display text-display-2 font-bold text-night-950">{title}</h1>
        <p className="mt-4 text-sm text-night-600">Last changed on {updated}</p>
        {draft && (
          // A standing notice, not news, so it shouldn't be announced as an alert.
          <Alert variant="warning" role="note" className="mt-8 rounded-2xl">
            <TriangleAlert aria-hidden />
            <AlertTitle>Draft, awaiting legal review</AlertTitle>
            <AlertDescription>
              This page describes how this website and our services work today. It is not yet a final legal document.
            </AlertDescription>
          </Alert>
        )}
        <p className="mt-8 text-[1.0625rem] leading-[1.75] text-night-700">{intro}</p>
        {sections.map((s) => (
          <section key={s.heading} className="mt-11">
            <h2 className="font-display text-display-4 font-bold text-night-950">{s.heading}</h2>
            {s.paragraphs?.map((p, i) => (
              <p key={i} className={paragraph}>
                {p}
              </p>
            ))}
            {s.list && (
              <ul className="mt-4 grid list-disc gap-2 pl-6 text-[1.0625rem] leading-[1.7] text-night-700 marker:text-brand-500">
                {s.list.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            )}
            {(Array.isArray(s.after) ? s.after : s.after ? [s.after] : []).map((p, i) => (
              <p key={`after-${i}`} className={paragraph}>
                {p}
              </p>
            ))}
          </section>
        ))}
      </div>
    </article>
  );
}
