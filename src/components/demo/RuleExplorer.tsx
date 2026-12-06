"use client";

import { ArrowRight } from "lucide-react";
import * as React from "react";

import { demoCompanies } from "@/lib/demo/companies";
import { isTargetIndustry, recommend, RULES, type RuleInput } from "@/lib/demo/recommend";
import { cn } from "@/lib/utils";

import { RecommendedBadge, SCORE_COLUMNS } from "./bits";

/** One example for each recommendation that the scoring rules produce on their own. */
const PRESETS = ["ERP System", "Loyaltyiz", "Website Dev", "High Priority", "Nurture"].flatMap((wanted) => {
  const company = demoCompanies.find((c) => c.recommended === wanted);
  return company ? [company] : [];
});

/** Set four scores and watch which rule decides the recommendation. */
export function RuleExplorer() {
  const id = React.useId();
  const [preset, setPreset] = React.useState<string | null>(PRESETS[0]?.name ?? null);
  const [input, setInput] = React.useState<RuleInput>(() => fromPreset(PRESETS[0]!));
  const { index, result } = recommend(input);

  const change = (patch: Partial<RuleInput>) => {
    setPreset(null);
    setInput((v) => ({ ...v, ...patch }));
  };

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="rounded-3xl bg-white p-5 text-night-950 shadow-float sm:p-8">
        <div role="group" aria-label="Start from an example company" className="flex flex-wrap gap-2">
          {PRESETS.map((c) => (
            <button
              key={c.name}
              type="button"
              aria-pressed={preset === c.name}
              onClick={() => {
                setPreset(c.name);
                setInput(fromPreset(c));
              }}
              className={cn(
                "min-h-9 rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60",
                preset === c.name ? "bg-night-950 text-white" : "bg-mist-100 text-night-800 hover:bg-mist-200",
              )}
            >
              {c.name}
            </button>
          ))}
        </div>

        {/* On narrow screens the full result is below the sliders, so show it here too. Screen readers hear the one below. */}
        <p aria-hidden className="mt-6 flex items-center gap-3 text-sm font-semibold text-night-600 lg:hidden">
          Recommendation <RecommendedBadge value={result} />
        </p>

        <div className="mt-8 grid gap-6">
          {SCORE_COLUMNS.map(({ key, label }) => (
            <div key={key}>
              <div className="flex items-center justify-between">
                <label htmlFor={`${id}-${key}`} className="font-semibold">
                  {label}
                </label>
                <output htmlFor={`${id}-${key}`} aria-live="off" className="font-ui text-xl font-semibold text-brand-700 tabular-nums">
                  {input[key]}
                </output>
              </div>
              <input
                id={`${id}-${key}`}
                type="range"
                min={0}
                max={100}
                step={5}
                value={input[key]}
                onChange={(e) => change({ [key]: Number(e.target.value) })}
                className="mt-2 h-6 w-full cursor-pointer accent-brand-500 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
              />
            </div>
          ))}
        </div>

        <div className="mt-7 grid gap-3 border-t border-mist-200 pt-6 sm:grid-cols-2">
          <Check label="Has a website on file" checked={input.hasWebsite} onChange={(hasWebsite) => change({ hasWebsite })} />
          <Check
            label="In a target industry"
            hint="Building materials, marble, stone, granite, furniture or electricals"
            checked={input.targetIndustry}
            onChange={(targetIndustry) => change({ targetIndustry })}
          />
        </div>
      </div>

      <div className="flex flex-col rounded-3xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-sm sm:p-8">
        <p className="text-sm font-semibold text-gold-300">Recommendation</p>
        <p aria-live="polite" className="mt-3">
          <RecommendedBadge value={result} className="px-4 py-1.5 text-base" />
        </p>
        <p className="mt-7 text-sm text-white/75">Checked from the top. The first rule that matches decides.</p>
        <ol className="mt-3 grid gap-1.5">
          {RULES.map((rule, i) => {
            const decides = i === index;
            return (
              <li
                key={rule.when}
                aria-current={decides ? "true" : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-[0.9375rem] transition-colors duration-300",
                  decides ? "bg-gold-400 text-night-950" : "text-white/80",
                )}
              >
                <span
                  className={cn(
                    "grid size-6 shrink-0 place-items-center rounded-full text-xs font-bold",
                    decides ? "bg-night-950 text-white" : "bg-white/10",
                  )}
                >
                  {i + 1}
                </span>
                <span className="min-w-0 flex-1">{rule.when}</span>
                <ArrowRight className="size-4 shrink-0 opacity-60" aria-hidden />
                <span className="w-24 shrink-0 font-semibold">{rule.result}</span>
              </li>
            );
          })}
        </ol>
        <p className="mt-auto pt-8 text-sm leading-relaxed text-white/75">
          The example companies are invented. You can also set scores that our rules never give, such as a Loyaltyiz
          score above 80. Those come only from lists that arrive with their own scores.
        </p>
      </div>
    </div>
  );
}

function fromPreset(c: (typeof demoCompanies)[number]): RuleInput {
  return { ...c.scores, hasWebsite: c.hasWebsite, targetIndustry: isTargetIndustry(c.industry) };
}

function Check({
  label,
  hint,
  checked,
  onChange,
}: {
  label: string;
  hint?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-2xl bg-mist-50 p-4 has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-ring/60">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 size-5 shrink-0 cursor-pointer accent-brand-500 outline-none"
      />
      <span>
        <span className="block text-[0.9375rem] font-semibold">{label}</span>
        {hint && <span className="mt-0.5 block text-[0.8125rem] leading-snug text-night-500">{hint}</span>}
      </span>
    </label>
  );
}
