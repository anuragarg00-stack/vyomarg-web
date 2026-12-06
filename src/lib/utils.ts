import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge has to be told about the custom type scale in globals.css,
 * or it reads `text-display-2` as a colour and drops it next to `text-night-950`.
 */
const twMerge = extendTailwindMerge({
  extend: { theme: { text: ["display-1", "display-2", "display-3", "display-4", "lead"] } },
});

/** Merge conditional class names, with later Tailwind utilities winning. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** "A", "A and B", "A, B and C". */
export function listText(items: readonly string[], conjunction: "and" | "or" = "and"): string {
  if (items.length < 2) return items.join("");
  return `${items.slice(0, -1).join(", ")} ${conjunction} ${items.at(-1)}`;
}

/** An ISO date as "6 December 2026". */
export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso));
}
