import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge has to be told about the custom type scale in globals.css,
 * or it reads `text-display-2` as a colour and drops it next to `text-prussian-950`.
 */
const twMerge = extendTailwindMerge({
  extend: { theme: { text: ["display-1", "display-2", "display-3", "display-4", "lead"] } },
});

/** Merge conditional class names, with later Tailwind utilities winning. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** A whole number grouped the Indian way: 1234567 → "12,34,567". */
export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(value);
}

/** A whole-rupee amount grouped the Indian way: 1234567 → "₹12,34,567". */
export function formatINR(value: number): string {
  return `₹${formatNumber(value)}`;
}

/** "1 credit" or "2 credits". */
export function credits(n: number): string {
  return `${formatNumber(n)} credit${n === 1 ? "" : "s"}`;
}
