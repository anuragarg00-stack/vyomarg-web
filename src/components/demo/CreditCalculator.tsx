"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import * as React from "react";

import { Button } from "@/components/ui/button";
import { pricing, recordCost, recordCredits, samePrice } from "@/lib/site";
import { credits, formatINR, formatNumber } from "@/lib/utils";

const STOPS = [25, 50, 100, 250, 500, 1000, 2500, 5000, 10_000];

/** How much it costs to unlock a given number of new records, at today's price. */
export function CreditCalculator() {
  const id = React.useId();
  const [step, setStep] = React.useState(3);
  const records = STOPS[step]!;
  const cost = recordCost(records);
  const pay = Math.max(cost, pricing.minRechargeInr);
  const spare = Math.floor(pay * pricing.creditsPerInr) - recordCredits(records);
  const perRecord = pricing.creditsPerDownload / pricing.creditsPerInr;
  const overMax = pay > pricing.maxRechargeInr;

  return (
    <div className="grid overflow-hidden rounded-[2rem] border border-mist-200 bg-white shadow-float lg:grid-cols-[1.2fr_1fr]">
      <div className="p-6 sm:p-10">
        <label htmlFor={id} className="font-semibold text-night-600">
          How many new records do you want to unlock?
        </label>
        {/* Not live: the slider already says its value, and the cost below is announced. */}
        <output htmlFor={id} aria-live="off" className="mt-2 block font-display text-[clamp(2.75rem,2rem+3vw,4.25rem)] leading-none font-bold text-night-950">
          {formatNumber(records)}
        </output>
        <input
          id={id}
          type="range"
          min={0}
          max={STOPS.length - 1}
          step={1}
          value={step}
          aria-valuetext={`${formatNumber(records)} records`}
          onChange={(e) => setStep(Number(e.target.value))}
          className="mt-8 h-6 w-full cursor-pointer accent-brand-500 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
        />
        <div aria-hidden className="mt-1 flex justify-between text-sm text-night-500">
          <span>{formatNumber(STOPS[0]!)}</span>
          <span>{formatNumber(STOPS[STOPS.length - 1]!)}</span>
        </div>
        <p className="mt-8 text-[0.9375rem] leading-relaxed text-night-600">
          Records you have already unlocked don&apos;t count. Opening or downloading them again is free.
        </p>
      </div>

      <div className="bg-deep relative isolate flex flex-col justify-between gap-10 overflow-hidden p-6 text-white sm:p-10">
        <div aria-hidden className="bg-glow pointer-events-none absolute inset-0 -z-10 opacity-80" />
        <div aria-live="polite">
          <p className="font-semibold text-gold-300">You would add</p>
          <p className="mt-2 font-display text-[clamp(2.75rem,2rem+3vw,4.25rem)] leading-none font-bold">
            {formatINR(pay)}
          </p>
          <p className="mt-4 text-[0.9375rem] leading-relaxed text-white/85">
            {pay > cost && spare > 0
              ? `${formatINR(pricing.minRechargeInr)} is the smallest amount you can add. You would still have ${credits(spare)} for later.`
              : `That is ${formatINR(perRecord)} for each new record, at the current ${samePrice ? "" : "download "}price.`}
            {overMax && ` You can add up to ${formatINR(pricing.maxRechargeInr)} in one payment, so this would take more than one.`}
          </p>
        </div>
        <Button asChild size="lg" variant="gold" className="w-full">
          <Link href="/signup">
            Start free <ArrowRight aria-hidden />
          </Link>
        </Button>
      </div>
    </div>
  );
}
