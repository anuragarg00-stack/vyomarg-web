import Link from "next/link";

import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

import { LOGO_GLIMPSES, LOGO_LETTERS, LOGO_RING, LOGO_VIEWBOX } from "./logo-paths";

/**
 * The Vyomarg logo, drawn inline so it stays sharp at any size and takes the
 * text colour of whatever it sits on: white on the night-sky bands, the night
 * colour on light ones. Always one colour, as supplied.
 */
export function BrandLogo({ className, title = siteConfig.name }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox={LOGO_VIEWBOX}
      role={title ? "img" : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
      fill="currentColor"
      fillRule="evenodd"
      className={cn("h-12 w-auto shrink-0 select-none", className)}
    >
      {[...LOGO_RING, ...LOGO_GLIMPSES, ...LOGO_LETTERS].map((d) => (
        <path key={d.slice(0, 24)} d={d} />
      ))}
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
      {/* Smaller on phones, so the logo, the Book a call button and the menu
          button share one row down to 320px wide. */}
      <BrandLogo title="" className="h-8 sm:h-11 lg:h-[3.25rem]" />
    </Link>
  );
}
