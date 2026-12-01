import {
  SpotFlag,
  SpotGauge,
  SpotPhone,
  SpotTelescope,
  SpotUnlock,
  type SpotIcon,
} from "@/components/illustrations/spots";
import { Emph, Swoosh } from "@/components/motion/Doodles";
import { Reveal } from "@/components/motion/Reveal";
import { TravelLine } from "@/components/motion/TravelLine";
import { Visual } from "@/components/product/Visual";
import { featureBySlug } from "@/lib/content/features";
import type { Visual as VisualType } from "@/lib/content/types";
import { cn } from "@/lib/utils";

import { ArrowLink, CheckList, SampleNote, SectionHeading, Stage, type PanelTone } from "./primitives";

type Step = {
  step: string;
  cost: "Free" | "Uses credits" | "Free for unlocked records";
  title: string;
  body: string;
  points: string[];
  /** Slug of the feature to read next. */
  feature: string;
  visual: VisualType;
  icon: SpotIcon;
  ring: string;
  tone: PanelTone;
};

/** The same five steps as the path on the home page, told in full. */
const STEPS: Step[] = [
  {
    step: "Search",
    cost: "Free",
    title: "Start broad, then narrow it down",
    body: "Type a company, contact name, phone number, city or industry. Then add filters and watch the number of matches change.",
    points: [
      "Filter by industry, state, city and seven company types",
      "Show only records with a phone number, website or contact name on file",
      "Remove any filter with one click",
    ],
    feature: "lead-search",
    visual: { kind: "crop", name: "filters" },
    icon: SpotTelescope,
    ring: "border-royal-400",
    tone: "ice",
  },
  {
    step: "Score",
    cost: "Free",
    title: "Sort by the score that fits",
    body: "Each record has an ERP, Loyaltyiz, Website and Confidence score, plus one recommendation. Choose the score that fits what you sell and start at the top.",
    points: [
      "Click a score's heading to sort by it",
      "Set a minimum score for a shorter list",
      "Read the rules behind each recommendation, and try them yourself",
    ],
    feature: "lead-scores",
    visual: { kind: "score-table", sort: "erp" },
    icon: SpotGauge,
    ring: "border-ice-400",
    tone: "clay",
  },
  {
    step: "Unlock",
    cost: "Uses credits",
    title: "Open the records you want",
    body: "Contact details are partly masked until you unlock a record. You see the cost and your new balance, and nothing is charged until you confirm.",
    points: [
      "Get every phone number and email on the record",
      "Get its contact name, street address and website too, where we have them",
      "Open or download it again for free, for as long as it stays in our database",
    ],
    feature: "unlock-contacts",
    visual: { kind: "crop", name: "maskedLead" },
    icon: SpotUnlock,
    ring: "border-clay-400",
    tone: "peach",
  },
  {
    step: "Call",
    cost: "Free for unlocked records",
    title: "Call from your phone, or take the list with you",
    body: "Copy a number and call it from your own phone. Or download up to 50 records at a time, as Excel or CSV, and import the file into your CRM.",
    points: [
      "Find the records you have unlocked in Purchased Leads",
      "Every file has the same 20 columns",
      "Locked records in a download need credits, and you see the cost first",
    ],
    feature: "exports",
    visual: { kind: "export-sheet" },
    icon: SpotPhone,
    ring: "border-peach-300",
    tone: "ice",
  },
  {
    step: "Report",
    cost: "Free for unlocked records",
    title: "Keep track of numbers that don't work",
    body: "Flag a number, and it stays red on your screen. If there is more to say, send feedback to our data team.",
    points: [
      "Other customers can't see your flags or feedback",
      "Pick one of five answers, and add a comment if you like",
      "Any reply appears on the same record",
    ],
    feature: "call-feedback",
    visual: { kind: "crop", name: "feedback" },
    icon: SpotFlag,
    ring: "border-flare-500",
    tone: "clay",
  },
];

export function Journey() {
  return (
    <section id="steps" aria-labelledby="steps-heading" className="section-y overflow-x-clip bg-background">
      <div className="container-site">
        <SectionHeading
          id="steps-heading"
          eyebrow="Five steps"
          note="follow the light"
          title={
            <>
              One path,{" "}
              <Emph underline={false}>
                start <Swoosh>to finish</Swoosh>
              </Emph>
            </>
          }
          lead="Work through all five, or stop after two. Searching and comparing scores never uses credits."
        />

        <TravelLine className="mt-14 sm:mt-20">
          <ol className="grid gap-20 py-2 lg:gap-28">
            {STEPS.map(({ icon: Icon, ...s }, i) => {
              const reverse = i % 2 === 1;
              const feature = featureBySlug(s.feature);
              return (
                <li
                  key={s.step}
                  className="relative grid grid-cols-[3.5rem_minmax(0,1fr)] gap-x-5 gap-y-8 lg:grid-cols-[minmax(0,1fr)_6rem_minmax(0,1fr)] lg:items-center lg:gap-x-8"
                >
                  <span
                    aria-hidden
                    className={cn(
                      "relative z-10 col-start-1 row-start-1 grid size-14 place-items-center rounded-full border-4 bg-white p-2.5 shadow-card [--spot-tile:var(--color-white)] lg:col-start-2 lg:size-24 lg:justify-self-center lg:border-[5px] lg:p-5",
                      s.ring,
                    )}
                  >
                    <Icon className="size-full" />
                  </span>

                  <Reveal className={cn("col-start-2 row-start-1 min-w-0", reverse ? "lg:col-start-3" : "lg:col-start-1")}>
                    <p className="flex flex-wrap items-center gap-x-3 gap-y-2">
                      <span className="font-semibold text-royal-700">
                        {i + 1}. {s.step}
                      </span>
                      <span
                        className={cn(
                          "rounded-full px-2.5 py-0.5 text-xs font-semibold",
                          s.cost === "Uses credits" ? "bg-clay-100 text-clay-900" : "bg-success-50 text-success-600",
                        )}
                      >
                        {s.cost}
                      </span>
                    </p>
                    <h3 className="mt-3 font-display text-display-3 font-bold text-prussian-950">{s.title}</h3>
                    <p className="mt-4 text-lead text-prussian-600">{s.body}</p>
                    <CheckList items={s.points} className="mt-6" />
                    {feature && (
                      <ArrowLink href={`/features/${feature.slug}`} className="mt-7">
                        More about {feature.inText}
                      </ArrowLink>
                    )}
                  </Reveal>

                  <Reveal
                    delay={0.1}
                    className={cn(
                      "col-span-2 row-start-2 min-w-0 lg:col-span-1 lg:row-start-1",
                      reverse ? "lg:col-start-1" : "lg:col-start-3",
                    )}
                  >
                    <Stage tone={s.tone}>
                      <Visual visual={s.visual} />
                    </Stage>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </TravelLine>
        <SampleNote className="mt-14 text-center" />
      </div>
    </section>
  );
}
