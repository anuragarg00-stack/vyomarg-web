import type { Recommendation, Scores } from "@/lib/demo/recommend";
import { cn } from "@/lib/utils";

/** The four scores, with the console's short column headings. */
export const SCORE_COLUMNS: { key: keyof Scores; label: string; short: string }[] = [
  { key: "erp", label: "ERP", short: "ERP" },
  { key: "loyaltyiz", label: "Loyaltyiz", short: "Loyaltyiz" },
  { key: "website", label: "Website", short: "Web" },
  { key: "confidence", label: "Confidence", short: "Conf." },
];

/**
 * A score as the console's table shows it. Three sit in a circle: green from 75,
 * amber from 45, grey below. Confidence is a percentage in plain text, with
 * cut-offs of its own: green from 90 and amber from 75.
 */
export function scoreClass(key: keyof Scores, value: number): string {
  const tone =
    key === "confidence"
      ? value >= 90
        ? "text-success-600"
        : value >= 75
          ? "text-gold-700"
          : "text-night-500"
      : value >= 75
        ? "bg-success-50 text-success-600 ring-1 ring-success-600/25 ring-inset"
        : value >= 45
          ? "bg-gold-50 text-gold-700 ring-1 ring-gold-700/25 ring-inset"
          : "bg-night-50 text-night-500 ring-1 ring-night-200 ring-inset";
  return cn("grid h-9 min-w-9 place-items-center rounded-full text-[13px] font-semibold tabular-nums", tone);
}

export const scoreText = (key: keyof Scores, value: number) => (key === "confidence" ? `${value}%` : `${value}`);

const TONE: Record<Recommendation, string> = {
  "ERP System": "bg-brand-50 text-brand-700",
  Loyaltyiz: "bg-success-50 text-success-600",
  "Website Dev": "bg-gold-50 text-gold-700",
  "Digital Mktg": "bg-blush-100 text-blush-800",
  "High Priority": "bg-success-50 text-success-600",
  Nurture: "bg-night-50 text-night-600",
};

export function RecommendedBadge({ value, className }: { value: Recommendation; className?: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap", TONE[value], className)}>
      <span className="sr-only">Recommended: </span>
      {value}
    </span>
  );
}
