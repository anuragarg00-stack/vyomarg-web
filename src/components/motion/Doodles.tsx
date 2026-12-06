"use client";

import { cn } from "@/lib/utils";

import { useShown } from "./useShown";

/*
 * The hand-made layer of the site: a handwritten note with a drawn arrow, and
 * the logo's ring as a swoosh under the phrase a heading leans on. Both draw
 * themselves in as they scroll into view. Colours are brand tokens.
 */

/*
 * Each arrow starts level with the middle of the words, arcs over like a
 * launch and comes down into the heading below.
 */
const ARROW = {
  line: "M4 16C14 6 30 4 36 14C40 21 38 31 32 40",
  head: "M31.8 32L32 40L39.4 37.1",
} as const;

/** A handwritten aside, slightly tilted, with an arrow that draws itself in. */
export function HandNote({
  children,
  tone = "light",
  arrow = true,
  className,
}: {
  children: React.ReactNode;
  tone?: "light" | "dark";
  arrow?: boolean;
  className?: string;
}) {
  const ref = useShown<HTMLSpanElement>(0.12);
  return (
    <span
      ref={ref}
      data-reveal=""
      className={cn(
        "inline-flex -rotate-2 items-center gap-1 font-hand text-[1.5rem] leading-none font-bold sm:text-[1.75rem]",
        tone === "dark" ? "text-gold-300" : "text-spark-600",
        className,
      )}
      style={{ "--rise": "8px" } as React.CSSProperties}
    >
      <span>{children}</span>
      {arrow && (
        <svg
          aria-hidden
          viewBox="0 0 48 48"
          // Top-aligned: the line starts at the words' middle and its tip hangs
          // below them, over the heading.
          className="size-10 shrink-0 self-start overflow-visible sm:size-11"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d={ARROW.line} pathLength={1} className="draw-line [--draw-delay:0.35s]" />
          <path d={ARROW.head} pathLength={1} className="draw-line [--draw-delay:1s]" />
        </svg>
      )}
    </span>
  );
}

/**
 * The phrase a heading leans on: italic, like the logo, in the accent colour.
 * Short phrases get the swoosh whole; for a long one, pass `underline={false}`
 * and wrap just its last words in <Swoosh> so the line can still wrap.
 */
export function Emph({
  children,
  tone = "light",
  underline = true,
  className,
}: {
  children: React.ReactNode;
  tone?: "light" | "dark";
  underline?: boolean;
  className?: string;
}) {
  return (
    <em
      className={cn(
        "italic [--swoosh:var(--color-spark-500)]",
        tone === "dark" ? "text-gold-400" : "text-brand-600",
        className,
      )}
    >
      {underline ? <Swoosh>{children}</Swoosh> : children}
    </em>
  );
}

/** The ring swoosh, drawn left to right. Keep the words short: they do not wrap. */
export function Swoosh({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useShown<HTMLSpanElement>(0.12);
  return (
    <span ref={ref} data-swoosh="" className={cn("relative inline-block whitespace-nowrap", className)}>
      {children}
      <span aria-hidden className="swoosh-line absolute -right-[0.18em] -bottom-[0.17em] -left-[0.06em] h-[0.2em]" />
    </span>
  );
}

/** The longest phrase that fits on one line of a headline on a 320px phone. */
const ONE_LINE = 15;

/**
 * A headline from the content files. Only as many of its last words as fit on
 * one line get the swoosh, so a longer phrase can wrap on a phone.
 */
export function HeadlineText({ text, emph }: { text: string; emph: string }) {
  const words = emph.split(" ");
  let from = words.length - 1;
  while (from > 0 && words.slice(from - 1).join(" ").length <= ONE_LINE) from -= 1;
  const before = words.slice(0, from).join(" ");
  return (
    <>
      {/* The space stays inside the text: on its own, screen readers can lose it. */}
      {`${text} `}
      <Emph underline={false}>
        {before && `${before} `}
        <Swoosh>{words.slice(from).join(" ")}</Swoosh>
      </Emph>
    </>
  );
}

/** A small four-point star that bobs gently; purely decorative. */
export function Sparkle({ className, delay = 0 }: { className?: string; delay?: number }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={cn("animate-bob pointer-events-none absolute size-6", className)}
      style={{ animationDelay: `${delay}s` }}
    >
      <path d="M12 2C13 8 16 11 22 12C16 13 13 16 12 22C11 16 8 13 2 12C8 11 11 8 12 2Z" fill="currentColor" />
    </svg>
  );
}
