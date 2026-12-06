import Link from "next/link";

import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

import { MARK, STACKED_WORD, WORD } from "./logo-paths";

/*
 * The Business Data logo, drawn inline so it stays sharp at any size and takes
 * the text colour of whatever it sits on: white on the night bands, Logo Purple
 * or Midnight Violet on light ones. Always one colour, as supplied.
 *
 *   stacked     the supplied artwork: "bd" above "BUSINESS DATA"
 *   horizontal  "bd" beside the words, for the header, where the stacked logo
 *               would make the words too small to read
 *   mark        "bd" alone, for the app icon and other small squares
 */
<<<<<<< HEAD
export function BrandLogo({ className, title = siteConfig.name }: { className?: string; title?: string }) {
=======

/** The words beside the mark: 2.2 times their size in the artwork, centred on the bowls of b and d. */
const SIDE = { scale: 2.2, gap: 170, bowlTop: 156 };
const sideWordH = WORD.h * SIDE.scale;
const sideWordY = (SIDE.bowlTop + MARK.h) / 2 - sideWordH / 2;
const SIDE_W = MARK.w + SIDE.gap + WORD.w * SIDE.scale;

export const LOGO_BOXES = {
  stacked: { w: MARK.w, h: STACKED_WORD.y + WORD.h },
  horizontal: { w: SIDE_W, h: MARK.h },
  mark: { w: MARK.w, h: MARK.h },
} as const;

export type LogoVariant = keyof typeof LOGO_BOXES;

export function BrandLogo({
  variant = "stacked",
  className,
  title = siteConfig.name,
}: {
  variant?: LogoVariant;
  className?: string;
  /** The accessible name; pass "" when the logo sits inside a link that already has one. */
  title?: string;
}) {
  const box = LOGO_BOXES[variant];
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
  return (
    <svg
      viewBox={`0 0 ${box.w} ${Math.ceil(box.h)}`}
      role={title ? "img" : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
      fill="currentColor"
      fillRule="evenodd"
      className={cn("h-12 w-auto shrink-0 select-none", className)}
    >
      <path d={MARK.d} />
      {variant === "stacked" && <path d={WORD.d} transform={`translate(${STACKED_WORD.x} ${STACKED_WORD.y})`} />}
      {variant === "horizontal" && (
        <path d={WORD.d} transform={`translate(${MARK.w + SIDE.gap} ${sideWordY.toFixed(1)}) scale(${SIDE.scale})`} />
      )}
    </svg>
  );
}

/** The logo as the home link. The link carries the name, so the drawing is silent. */
export function LogoLink({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} home`}
      className={cn(
        "inline-flex shrink-0 items-center rounded-md outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60",
        className,
      )}
    >
<<<<<<< HEAD
      {/* Smaller on phones, so the logo, the Book a call button and the menu
          button share one row down to 320px wide. */}
      <BrandLogo title="" className="h-8 sm:h-11 lg:h-[3.25rem]" />
=======
      <BrandLogo variant="horizontal" title="" className="h-9 lg:h-10" />
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
    </Link>
  );
}
