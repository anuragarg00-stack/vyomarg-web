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
          ? "text-clay-700"
          : "text-prussian-500"
      : value >= 75
        ? "bg-success-50 text-success-600 ring-1 ring-success-600/25 ring-inset"
        : value >= 45
          ? "bg-clay-50 text-clay-700 ring-1 ring-clay-700/25 ring-inset"
          : "bg-prussian-50 text-prussian-500 ring-1 ring-prussian-200 ring-inset";
  return cn("grid h-9 min-w-9 place-items-center rounded-full text-[13px] font-semibold tabular-nums", tone);
}

export const scoreText = (key: keyof Scores, value: number) => (key === "confidence" ? `${value}%` : `${value}`);

const TONE: Record<Recommendation, string> = {
  "ERP System": "bg-royal-50 text-royal-700",
  Loyaltyiz: "bg-success-50 text-success-600",
  "Website Dev": "bg-clay-50 text-clay-700",
  "Digital Mktg": "bg-peach-100 text-peach-800",
  "High Priority": "bg-success-50 text-success-600",
  Nurture: "bg-prussian-50 text-prussian-600",
};

export function RecommendedBadge({ value, className }: { value: Recommendation; className?: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap", TONE[value], className)}>
      <span className="sr-only">Recommended: </span>
      {value}
    </span>
  );
}
