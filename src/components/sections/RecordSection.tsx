import { Eye, Lock } from "lucide-react";

import { RecordHub } from "@/components/illustrations/RecordHub";
import { Emph, Swoosh } from "@/components/motion/Doodles";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

import { SectionHeading } from "./primitives";

const FREE = [
  "Company name and type",
  "Industry, city and state, where we have them",
  "All four scores and the recommendation",
  "How many phone numbers are on file",
];

const LOCKED = [
  "Every phone number and email we have",
  "The contact name, where we have it (the app labels it Owner)",
  "The street address and PIN code, where we have them",
  "The website address, where we have it",
];

/** What a record holds: what is free to see, and what one unlock reveals. */
export function RecordSection({ className }: { className?: string }) {
  return (
    <section aria-labelledby="record-heading" className={cn("section-y overflow-x-clip", className)}>
      <div className="container-site grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:gap-16">
        <div>
          <SectionHeading
            id="record-heading"
            align="left"
            eyebrow="Inside a record"
            note="look first, then decide"
            title={
              <>
                {"Plenty to see "}
                <Emph underline={false}>
                  before <Swoosh>you pay.</Swoosh>
                </Emph>
              </>
            }
            lead="Open any record for free. Contact details stay partly masked until you unlock it, and one unlock covers the whole record."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <Reveal className="rounded-3xl border border-mist-200 bg-white p-6">
              <h3 className="flex items-center gap-2 font-semibold text-night-950">
                <Eye className="size-5 text-brand-600" aria-hidden /> Free to see
              </h3>
              <List items={FREE} />
            </Reveal>
            <Reveal delay={0.08} className="rounded-3xl border border-gold-200 bg-gold-50 p-6">
              <h3 className="flex items-center gap-2 font-semibold text-night-950">
                <Lock className="size-5 text-gold-700" aria-hidden /> Revealed when you unlock
              </h3>
              <List items={LOCKED} />
            </Reveal>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-night-600">
            Some records have no phone number or email. Before you unlock one, check how many phone numbers are on file
            and look at the masked numbers: a placeholder such as “N/A” can count as a phone number. Some web addresses
            appear only in the optional Website URL column and in downloads.
          </p>
        </div>
        <RecordHub className="max-w-[26rem] sm:max-w-[30rem]" />
      </div>
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 grid gap-2.5 text-[0.9375rem] leading-snug text-night-700">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5">
          <span aria-hidden className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-night-300" />
          {item}
        </li>
      ))}
    </ul>
  );
}
