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
 * The phrase a heading leans on: italic, like the logo, in the accent colour,
 * with the swoosh under it. The phrase wraps like any other words, and each
 * line it takes gets its own swoosh. To swoosh only part of it, pass
 * `underline={false}` and wrap those words in <Swoosh>.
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
<<<<<<< HEAD
    <em className={cn("italic", tone === "dark" ? "text-gold-400" : "text-brand-600", className)}>
=======
    <em
      className={cn(
        "italic [--swoosh:var(--color-spark-500)]",
        tone === "dark" ? "text-gold-400" : "text-brand-600",
        className,
      )}
    >
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
      {underline ? <Swoosh>{children}</Swoosh> : children}
    </em>
  );
}

/**
 * The ring swoosh under some words, drawn left to right as they scroll into
 * view. It is the words' own background (swoosh-under in globals.css), so it
 * follows them onto a second line. Without JavaScript, with reduced motion and
 * on paper it is simply there.
 */
export function Swoosh({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useShown<HTMLSpanElement>(0.12);
  return (
    <span ref={ref} data-swoosh="" className={cn("swoosh-under", className)}>
      {children}
    </span>
  );
}

/** A headline from the content files: plain words, then the emphasised phrase with its swoosh. */
export function HeadlineText({ text, emph, tone = "light" }: { text: string; emph: string; tone?: "light" | "dark" }) {
  return (
    <>
      {/* The space stays inside the text: on its own, screen readers can lose it. */}
      {`${text} `}
<<<<<<< HEAD
      <Emph tone={tone}>{emph}</Emph>
=======
      <Emph underline={false}>
        {before && `${before} `}
        <Swoosh>{words.slice(from).join(" ")}</Swoosh>
      </Emph>
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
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
