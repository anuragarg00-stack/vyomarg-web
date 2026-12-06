import Link from "next/link";

import { Emph } from "@/components/motion/Doodles";
import { Visual } from "@/components/product/Visual";
import { ArrowLink, CheckList, SampleNote, SectionHeading, Stage, type PanelTone } from "@/components/sections/primitives";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { featureBySlug } from "@/lib/content/features";
import type { Visual as VisualType } from "@/lib/content/types";

const TABS: {
  value: string;
  label: string;
  title: string;
  lead: string;
  points: string[];
  href: string;
  visual: VisualType;
  tone: PanelTone;
}[] = [
  {
    value: "search",
    label: "Search",
    title: "Start with the right companies",
    lead: "Search and filter as much as you like. Neither uses credits.",
    points: [
      "Search by company, contact name, phone number, city or industry",
      "Filter by industry, state, city and company type",
      "Show only records with a phone number, website or contact name on file",
      "See how many records match",
    ],
    href: "/features/lead-search",
    visual: { kind: "crop", name: "filters" },
    tone: "mist",
  },
  {
    value: "scores",
    label: "Scores",
    title: "Put the best matches first",
    lead: "Four scores and one recommendation help you choose who to call first.",
    points: [
      "ERP, Loyaltyiz, Website and Confidence, from 0 to 100",
      "Sort the list by any of them",
      "Set a minimum score to shorten the list",
      "Every score is visible before you pay",
    ],
    href: "/features/lead-scores",
    visual: { kind: "score-table", sort: "erp" },
    tone: "gold",
  },
  {
    value: "unlock",
    label: "Unlock",
    title: "Know the cost before you confirm",
    lead: "Each unlock shows what it will cost and what your balance will be.",
    points: [
      "One price for everything on the record",
      "Charged only once on your account",
      "Saved in Purchased Leads, where you can find it again",
      "If your credits cover only part of a download, take just that part",
    ],
    href: "/features/unlock-contacts",
    visual: { kind: "crop", name: "partial" },
    tone: "blush",
  },
  {
    value: "feedback",
    label: "Feedback",
    title: "Keep track of numbers that don't work",
    lead: "Flag a number so you don't call it again, and tell our data team what happened.",
    points: [
      "Flagged numbers turn red on your screen",
      "Other customers can't see your flags or feedback",
      "Five quick answers for how a call went",
      "See whether your report is open or resolved, and any reply",
    ],
    href: "/features/call-feedback",
    visual: { kind: "crop", name: "feedback" },
    tone: "mist",
  },
  {
    value: "export",
    label: "Export",
    title: "Take your list with you",
    lead: "Download the records you choose as Excel or CSV, with nothing masked.",
    points: [
      "Up to 50 records at a time",
      "The same 20 columns in every file",
      "Free for records you have already unlocked",
      "A cost check before you download locked records",
    ],
    href: "/features/exports",
    visual: { kind: "export-sheet" },
    tone: "gold",
  },
  {
    value: "analytics",
    label: "Analytics",
    title: "See the whole picture",
    lead: "Follow your own credits on the dashboard, and explore the whole database in Analytics.",
    points: [
      "Your balance, unlocks and credit history",
      "Average scores, and how widely each one varies",
      "The top industries, states and cities",
      "Companies by recommendation",
    ],
    href: "/features/dashboard-analytics",
    visual: { kind: "crop", name: "companyMix" },
    tone: "mist",
  },
];

/** The feature's own name for "More about …", as on /product and the solution pages. */
function featureName(href: string, fallback: string) {
  return featureBySlug(href.replace("/features/", ""))?.inText ?? fallback.toLowerCase();
}

export function FeatureTabs() {
  return (
    <section id="features" aria-labelledby="features-heading" className="section-y bg-white">
      <div className="container-site">
        <SectionHeading
          id="features-heading"
          eyebrow="Features"
          note="take a closer look"
          title={
            <>
              What you can do <Emph>before the call</Emph>
            </>
          }
          lead="Find companies, choose who to call first, and get the contact details you need."
        />

        <Tabs defaultValue="search" className="mt-12 gap-10 sm:mt-14">
          <TabsList
            aria-label="Features"
            className="-mx-4 flex h-auto w-[calc(100%+2rem)] justify-start gap-2 overflow-x-auto bg-transparent p-2 px-4 [scrollbar-width:none] max-sm:[mask-image:linear-gradient(to_right,black_calc(100%_-_1rem),transparent)] sm:mx-0 sm:w-full sm:px-2"
          >
            {TABS.map((t) => (
              <TabsTrigger
                key={t.value}
                value={t.value}
                className="h-12 min-w-max flex-1 rounded-full bg-mist-100 px-5 text-[0.9375rem] font-semibold text-night-800 hover:bg-mist-200 hover:text-night-950 data-[state=active]:bg-night-950 data-[state=active]:text-white data-[state=active]:shadow-card"
              >
                {t.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {TABS.map((t) => (
            <TabsContent
              key={t.value}
              value={t.value}
              className="grid items-center gap-10 duration-500 data-[state=active]:fade-in-0 data-[state=active]:slide-in-from-bottom-2 motion-safe:data-[state=active]:animate-in lg:grid-cols-[0.85fr_1.15fr] lg:gap-14"
            >
              <div>
                <h3 className="font-display text-display-3 font-bold text-night-950">{t.title}</h3>
                <p className="mt-4 text-lead text-night-600">{t.lead}</p>
                <CheckList items={t.points} className="mt-7" />
                <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <Button asChild size="lg">
                    <Link href="/signup">Start free</Link>
                  </Button>
                  <ArrowLink href={t.href}>{`More about ${featureName(t.href, t.label)}`}</ArrowLink>
                </div>
              </div>
              <Stage tone={t.tone} className="min-w-0 lg:grid lg:min-h-[34rem] lg:items-center">
                <Visual visual={t.visual} />
              </Stage>
            </TabsContent>
          ))}
        </Tabs>
        <SampleNote className="mt-6 text-center" />
      </div>
    </section>
  );
}
