import { ArrowDown } from "lucide-react";

import { RecommendedBadge, SCORE_COLUMNS, scoreClass, scoreText } from "@/components/demo/bits";
import { demoCompanies, DEMO_PHONE } from "@/lib/demo/companies";
import type { Scores } from "@/lib/demo/recommend";
import { screens } from "@/lib/content/screens";
import type { Visual as VisualType } from "@/lib/content/types";
import { cn } from "@/lib/utils";

import { AppWindow, ScreenCrop } from "./AppWindow";

/** The picture a feature or solution asks for. */
export function Visual({ visual, priority, className }: { visual: VisualType; priority?: boolean; className?: string }) {
  switch (visual.kind) {
    case "screen":
      return (
        <AppWindow
          screen={screens[visual.name]}
          priority={priority}
          className={className}
          sizes="(min-width: 1280px) 1000px, 100vw"
        />
      );
    case "crop":
      return (
        <ScreenCrop
          name={visual.name}
          sizes="(min-width: 640px) 26rem, 90vw"
          priority={priority}
          className={cn("mx-auto w-full max-w-[26rem]", (visual.name.startsWith("filters") || visual.name === "contacts") && "max-w-[15.5rem]", className)}
        />
      );
    case "before-after":
      return <BeforeAfter priority={priority} className={className} />;
    case "export-sheet":
      return <ExportSheet className={className} />;
    case "score-table":
      return <ScoreTable sort={visual.sort} className={className} />;
  }
}

/** On the narrowest phones there's only room for three scores. */
const spare = (key: keyof Scores) => key === "confidence" && "@max-[18rem]:hidden";

/**
 * The top sample companies for one score. Drawn rather than photographed: the
 * console's table is at least 1080px wide, so a picture of it would be too
 * small to read here.
 */
function ScoreTable({ sort, className }: { sort: keyof Scores; className?: string }) {
  const rows = [...demoCompanies].sort((a, b) => b.scores[sort] - a.scores[sort]).slice(0, 5);
  const sortedBy = SCORE_COLUMNS.find((c) => c.key === sort)!.label;
  return (
    <figure className={cn("@container overflow-hidden rounded-2xl border border-mist-200 bg-white font-ui text-night-950 shadow-float", className)}>
      <table className="w-full border-collapse text-left">
        <caption className="sr-only">Five sample companies, sorted by {sortedBy} score from high to low</caption>
        <thead>
          <tr className="border-b border-mist-200 bg-mist-25 text-[0.6875rem] text-night-500 sm:text-xs">
            <th scope="col" className="py-3 pr-1 pl-3 font-medium sm:pl-5">
              Company
            </th>
            {SCORE_COLUMNS.map((c) => {
              const active = c.key === sort;
              return (
                <th
                  key={c.key}
                  scope="col"
                  aria-sort={active ? "descending" : undefined}
                  className={cn("px-0.5 py-3 text-center font-medium last:pr-2 sm:px-2 sm:last:pr-4", active ? "font-semibold text-brand-700" : spare(c.key))}
                >
                  <span className="inline-flex items-center gap-0.5">
                    {c.short}
                    {active && <ArrowDown className="size-3" aria-hidden />}
                  </span>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {rows.map((c) => (
            <tr key={c.name} className="border-b border-mist-200 last:border-0">
              <th scope="row" className="py-3 pr-1 pl-3 text-left align-middle font-normal sm:pl-5">
                <span className="block text-[0.8125rem] leading-snug font-medium sm:text-sm">{c.name}</span>
                <RecommendedBadge value={c.recommended} className="mt-1.5 px-2 py-0.5 text-[0.6875rem]" />
              </th>
              {SCORE_COLUMNS.map(({ key }) => (
                <td key={key} className={cn("px-0.5 py-3 last:pr-2 sm:px-2 sm:last:pr-4", key === sort ? "bg-brand-25" : spare(key))}>
                  <span className={cn(scoreClass(key, c.scores[key]), "mx-auto w-fit")}>{scoreText(key, c.scores[key])}</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

/** One company's record, locked, and another's, unlocked. As a page's main picture, the first one loads straight away. */
function BeforeAfter({ priority, className }: { priority?: boolean; className?: string }) {
  return (
    <div className={cn("grid items-center gap-5 md:grid-cols-[1fr_auto_1fr]", className)}>
      <figure>
        <div className="relative max-h-[26rem] overflow-hidden rounded-t-2xl">
          <ScreenCrop name="maskedLead" sizes="(min-width: 768px) 28rem, 90vw" priority={priority} className="shadow-none" />
          <span aria-hidden className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white to-transparent" />
        </div>
        <figcaption className="mt-3 text-center text-sm font-semibold text-night-600">One company, locked</figcaption>
      </figure>
      <span className="mx-auto text-sm font-semibold text-night-600">and</span>
      <figure>
        <div className="relative max-h-[26rem] overflow-hidden rounded-t-2xl">
          <ScreenCrop name="lead" sizes="(min-width: 768px) 28rem, 90vw" className="shadow-none" />
          <span aria-hidden className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white to-transparent" />
        </div>
        <figcaption className="mt-3 text-center text-sm font-semibold text-night-600">Another company, unlocked</figcaption>
      </figure>
    </div>
  );
}

/** The export's columns, in order: HEADERS in the backend's export_service.py. */
const EXPORT_COLUMNS = [
  "Company",
  "ID",
  "Type",
  "Owner",
  "City",
  "State",
  "Industry",
  "Phone 1",
  "Phone 2",
  "Phone 3",
  "Email",
  "Has Website",
  "Website",
  "ERP Score",
  "Loyaltyiz Score",
  "Web Score",
  "Confidence",
  "Recommended",
  "Source Sheet",
  "Last Updated",
];

/**
 * A few columns of an export as a small sheet, and the names of all 20. Only
 * three columns, so phone numbers are never cut off in a narrow column.
 */
function ExportSheet({ className }: { className?: string }) {
  // Exports run from A to Z by company name.
  const rows = demoCompanies
    .filter((c) => c.owner)
    .sort((a, b) => a.name.localeCompare(b.name))
    .slice(0, 5);
  return (
    <figure className={cn("overflow-hidden rounded-2xl border border-mist-200 bg-white font-ui text-night-950 shadow-float", className)}>
      <div aria-hidden className="flex items-center gap-2 bg-success-600 px-4 py-2.5 text-sm font-medium text-white">
        leads_with_contacts.xlsx
        <span className="ml-auto rounded bg-night-950/15 px-2 py-0.5 text-xs">Leads</span>
      </div>
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Sample of an export file">
        <table className="w-full border-collapse text-left text-[0.8125rem]">
          <thead>
            <tr className="bg-mist-100">
              {["Company", "City", "Phone 1"].map((h) => (
                <th key={h} scope="col" className="border-r border-b border-mist-200 px-3 py-2 font-semibold last:border-r-0">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((c) => (
              <tr key={c.name}>
                {/* Company names may wrap; the city and number stay on one line. */}
                {[c.name, c.city, DEMO_PHONE].map((cell, i) => (
                  <td key={i} className={cn("border-r border-b border-mist-200 px-3 py-2 last:border-r-0", i > 0 && "whitespace-nowrap")}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className="p-4">
        <p className="text-sm font-semibold">All {EXPORT_COLUMNS.length} columns</p>
        <ul className="mt-2.5 flex flex-wrap gap-1.5">
          {EXPORT_COLUMNS.map((c) => (
            <li key={c} className="rounded-full bg-mist-100 px-2.5 py-1 text-xs text-night-700">
              {c}
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  );
}
