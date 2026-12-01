"use client";

import { Coins, Globe, Lock, Phone, RotateCcw, Search, User, X } from "lucide-react";
import Link from "next/link";
import * as React from "react";

import { demoCompanies, DEMO_PHONE, type DemoCompany } from "@/lib/demo/companies";
import type { Scores } from "@/lib/demo/recommend";
import { pricing } from "@/lib/site";
import { cn, credits as creditsLabel } from "@/lib/utils";

import { RecommendedBadge, SCORE_COLUMNS, scoreClass, scoreText } from "./bits";

/** What one record costs, and enough sample credits to unlock three. */
const COST = pricing.creditsPerView;
const START_CREDITS = 3 * COST;
const SHOWN = 5;

const INDUSTRIES = [...new Set(demoCompanies.map((c) => c.industry))].sort();

/**
 * A small working copy of the Leads screen. It behaves like the console:
 * searching and sorting are free, each unlock shows its cost first, and a
 * record is charged only once. The companies are invented.
 */
export function LeadDemo() {
  const id = React.useId();
  const [query, setQuery] = React.useState("");
  const [industry, setIndustry] = React.useState("");
  const [sort, setSort] = React.useState<keyof Scores>("erp");
  const [unlocked, setUnlocked] = React.useState<ReadonlySet<string>>(new Set());
  const [confirming, setConfirming] = React.useState<string | null>(null);
  const [announcement, setAnnouncement] = React.useState("");
  const credits = START_CREDITS - unlocked.size * COST;

  const matches = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return demoCompanies
      .filter(
        (c) =>
          (!industry || c.industry === industry) && (!q || `${c.name}\n${c.city}\n${c.industry}`.toLowerCase().includes(q)),
      )
      .sort((a, b) => b.scores[sort] - a.scores[sort]);
  }, [query, industry, sort]);

  function unlock(company: DemoCompany) {
    setUnlocked((prev) => new Set(prev).add(company.name));
    setConfirming(null);
    setAnnouncement(`${company.name} unlocked. You have ${creditsLabel(credits - COST)} left.`);
  }

  function reset() {
    setUnlocked(new Set());
    setConfirming(null);
    setAnnouncement(`Demo reset. You have ${creditsLabel(START_CREDITS)}.`);
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-ice-200 bg-white font-ui text-prussian-950 shadow-float">
      <p aria-live="polite" className="sr-only">
        {announcement}
      </p>

      <div className="flex flex-col gap-3 border-b border-ice-200 p-4 sm:p-5 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-prussian-400" aria-hidden />
          <label htmlFor={`${id}-q`} className="sr-only">
            Search the demo by company, city or industry
          </label>
          <input
            id={`${id}-q`}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Company, city or industry"
            autoComplete="off"
            className="h-11 w-full rounded-xl border border-ice-300 bg-white pr-10 pl-10 text-base outline-none placeholder:text-prussian-400 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/40 sm:text-[0.9375rem]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-2 grid size-8 -translate-y-1/2 place-items-center rounded-full text-prussian-500 outline-none hover:bg-ice-100 focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              <X className="size-4" aria-hidden />
            </button>
          )}
        </div>
        <div className="flex items-center gap-3">
          <label htmlFor={`${id}-industry`} className="sr-only">
            Industry
          </label>
          <select
            id={`${id}-industry`}
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            className="h-11 min-w-0 flex-1 rounded-xl border border-ice-300 bg-white px-3 text-base outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/40 sm:text-[0.9375rem] md:w-56"
          >
            <option value="">All industries</option>
            {INDUSTRIES.map((i) => (
              <option key={i}>{i}</option>
            ))}
          </select>
          <span
            className={cn(
              "flex h-11 shrink-0 items-center gap-2 rounded-full border px-3.5 text-sm",
              credits > 0 ? "border-ice-200 text-prussian-600" : "border-flare-200 bg-flare-50 text-flare-700",
            )}
          >
            <Coins className="size-4" aria-hidden />
            <span>
              <span className="font-semibold tabular-nums">{credits}</span> credit{credits === 1 ? "" : "s"}
            </span>
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-3 border-b border-ice-200 bg-ice-25 px-4 py-3 sm:px-5">
        <div role="group" aria-label="Sort by score, high to low" className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-sm text-prussian-500">Sort by</span>
          {SCORE_COLUMNS.map((s) => (
            <button
              key={s.key}
              type="button"
              aria-pressed={sort === s.key}
              onClick={() => setSort(s.key)}
              className={cn(
                "h-9 rounded-full px-3.5 text-sm font-medium transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
                sort === s.key ? "bg-royal-500 text-white" : "bg-white text-prussian-700 ring-1 ring-ice-300 hover:bg-ice-100",
              )}
            >
              {s.label}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="text-sm text-prussian-500 sm:ml-auto">
          {matches.length > SHOWN
            ? `Top ${SHOWN} of ${matches.length} matches`
            : `${matches.length} match${matches.length === 1 ? "" : "es"}`}
        </p>
      </div>

      {matches.length === 0 ? (
        <div className="px-5 py-16 text-center">
          <p className="font-medium">No companies match</p>
          <p className="mt-1 text-sm text-prussian-500">Try a different search, or choose all industries.</p>
        </div>
      ) : (
        <ul className="divide-y divide-ice-200">
          {matches.slice(0, SHOWN).map((c) => (
            <Row
              key={c.name}
              company={c}
              sort={sort}
              credits={credits}
              open={unlocked.has(c.name)}
              confirming={confirming === c.name}
              onAsk={() => setConfirming(c.name)}
              onCancel={() => setConfirming(null)}
              onConfirm={() => unlock(c)}
            />
          ))}
        </ul>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ice-200 bg-ice-25 px-4 py-3.5 text-sm text-prussian-500 sm:px-5">
        <span>Invented companies and placeholder contact details. Nothing you type here is sent or saved.</span>
        {unlocked.size > 0 && (
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 rounded-md font-medium text-royal-700 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            <RotateCcw className="size-3.5" aria-hidden /> Reset the demo
          </button>
        )}
      </div>
    </div>
  );
}

function Row({
  company: c,
  sort,
  credits,
  open,
  confirming,
  onAsk,
  onCancel,
  onConfirm,
}: {
  company: DemoCompany;
  sort: keyof Scores;
  credits: number;
  open: boolean;
  confirming: boolean;
  onAsk: () => void;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  const owner = open ? c.owner : c.maskedOwner;
  const askRef = React.useRef<HTMLButtonElement>(null);
  const confirmRef = React.useRef<HTMLButtonElement>(null);
  const openRef = React.useRef<HTMLParagraphElement>(null);
  const before = React.useRef({ confirming, open });

  // Keep the keyboard focus on whatever replaces the button that was pressed.
  React.useEffect(() => {
    const was = before.current;
    if (confirming && !was.confirming) confirmRef.current?.focus();
    else if (open && !was.open) openRef.current?.focus();
    else if (!confirming && was.confirming && !open) askRef.current?.focus({ preventScroll: true });
    before.current = { confirming, open };
  }, [confirming, open]);

  return (
    <li className="grid gap-4 p-4 sm:p-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1.2fr)_minmax(0,1fr)] lg:items-center">
      <div className="min-w-0">
        <h3 className="font-medium">{c.name}</h3>
        <p className="mt-0.5 text-sm text-prussian-500">
          {c.industry} · {c.city}
        </p>
        <p className="mt-2 flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full bg-royal-50 px-2 py-0.5 font-medium text-royal-700">{c.type}</span>
          <span className="inline-flex items-center gap-1 text-prussian-500">
            <Globe className="size-3.5" aria-hidden />
            {c.hasWebsite ? "Website on file" : "No website on file"}
          </span>
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <dl className="flex gap-3">
          {SCORE_COLUMNS.map((s) => {
            const value = c.scores[s.key];
            const active = sort === s.key;
            return (
              <div key={s.key} className="flex w-[3.4rem] flex-col-reverse items-center gap-1">
                <dt className={cn("text-[11px]", active ? "font-semibold text-royal-700" : "text-prussian-500")}>
                  {s.short}
                </dt>
                <dd className={scoreClass(s.key, value)}>{scoreText(s.key, value)}</dd>
              </div>
            );
          })}
        </dl>
        <RecommendedBadge value={c.recommended} />
      </div>

      <div className="min-h-[5.5rem] content-center rounded-2xl bg-ice-50 p-3.5 text-sm lg:bg-transparent lg:p-0">
        {confirming ? (
          credits >= COST ? (
            <div role="group" aria-label={`Unlock ${c.name}`}>
              <p>
                <span className="font-semibold">Use {creditsLabel(COST)}?</span>{" "}
                <span className="text-prussian-500">Balance after: {credits - COST}</span>
              </p>
              <div className="mt-2 flex gap-2">
                <button ref={confirmRef} type="button" onClick={onConfirm} className={cn(smallButton, "bg-royal-500 text-white hover:bg-royal-600")}>
                  Unlock
                </button>
                <button type="button" onClick={onCancel} className={cn(smallButton, "bg-white text-prussian-700 ring-1 ring-ice-300 hover:bg-ice-100")}>
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div role="group" aria-label="No credits left">
              <p>
                <span className="font-semibold">You have no sample credits left.</span>{" "}
                <span className="text-prussian-500">Nothing was charged.</span>
              </p>
              <div className="mt-2 flex gap-2">
                <Link href="/signup" className={cn(smallButton, "bg-royal-500 text-white hover:bg-royal-600")}>
                  Start free
                </Link>
                <button ref={confirmRef} type="button" onClick={onCancel} className={cn(smallButton, "bg-white text-prussian-700 ring-1 ring-ice-300 hover:bg-ice-100")}>
                  Close
                </button>
              </div>
            </div>
          )
        ) : (
          <>
            <p ref={openRef} tabIndex={-1} className="flex items-center gap-2 rounded-md outline-none">
              <Phone className={cn("size-4 shrink-0", open ? "text-success-600" : "text-prussian-400")} aria-hidden />
              <span className={cn("tabular-nums", open ? "font-semibold" : "text-prussian-500")}>
                {open ? DEMO_PHONE : c.maskedPhone}
              </span>
              {!open && <span className="sr-only">(partly masked)</span>}
              {open && <span className="rounded-full bg-success-50 px-2 py-0.5 text-[11px] font-semibold text-success-600">Unlocked</span>}
            </p>
            <p className="mt-1.5 flex items-center gap-2 text-prussian-500">
              <User className="size-4 shrink-0 text-prussian-400" aria-hidden />
              {owner ?? "No owner on file"}
            </p>
            {!open && (
              <button
                ref={askRef}
                type="button"
                onClick={onAsk}
                aria-label={`View details of ${c.name} for ${creditsLabel(COST)}`}
                className={cn(smallButton, "mt-2 bg-royal-50 text-royal-700 hover:bg-royal-100")}
              >
                <Lock className="size-3.5" aria-hidden />
                View details <span className="font-normal opacity-80">· {COST} cr</span>
              </button>
            )}
          </>
        )}
      </div>
    </li>
  );
}

const smallButton =
  "inline-flex h-9 items-center gap-1.5 rounded-lg px-3 text-[13px] font-medium transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60";
