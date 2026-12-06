import { ArrowRight, Check, Clock } from "lucide-react";
import Link from "next/link";

import { SpotTile, type SpotIcon } from "@/components/illustrations/spots";
import { serviceBySlug } from "@/lib/content/services";
import type { Package, Tone } from "@/lib/content/types";
import { priceText } from "@/lib/site";
import { cn } from "@/lib/utils";

/*
 * Cards shared by the agency pages. Each is one link (the whole card is the
 * target, the title is the link's name) or a plain panel.
 */

/** A card that leads to another page: a picture, a title, a line and an arrow. */
export function LinkCard({
  href,
  icon,
  tone = "mist",
  title,
  body,
  kicker,
  cta = "Read more",
  size = "md",
  className,
}: {
  href: string;
  icon: SpotIcon;
  tone?: Tone;
  title: string;
  body: string;
  /** A small line above the title. */
  kicker?: string;
  cta?: string;
  size?: "md" | "lg";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "group relative flex h-full flex-col items-start rounded-3xl border border-mist-200 bg-white transition-[transform,box-shadow,border-color] duration-300 focus-within:border-brand-400 hover:-translate-y-1 hover:border-mist-300 hover:shadow-card motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        size === "lg" ? "p-7 sm:p-8" : "p-6",
        className,
      )}
    >
      <SpotTile icon={icon} tone={tone} size={size === "lg" ? "xl" : "lg"} className="transition-transform duration-300 group-hover:-rotate-6 motion-reduce:transition-none" />
      {kicker && <p className="mt-5 text-[0.8125rem] font-semibold text-brand-700">{kicker}</p>}
      <h3 className={cn("font-display font-bold text-night-950", kicker ? "mt-1" : "mt-5", size === "lg" ? "text-display-4" : "text-[1.1875rem] leading-tight")}>
        <Link href={href} className="outline-none after:absolute after:inset-0 after:rounded-3xl focus-visible:after:ring-[3px] focus-visible:after:ring-ring/60">
          {title}
        </Link>
      </h3>
      <p className="mt-2 mb-5 text-[0.9375rem] leading-relaxed text-night-600">{body}</p>
      <span aria-hidden className="mt-auto inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold text-brand-700">
        {cta}
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
      </span>
    </div>
  );
}

/** A plain card: a picture, a title and a short paragraph. */
export function PointCard({
  icon,
  tone = "mist",
  title,
  body,
  tint = "white",
  className,
}: {
  icon?: SpotIcon;
  tone?: Tone;
  title: string;
  body: string;
  tint?: "white" | "background";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex h-full flex-col items-start rounded-3xl border border-mist-200 p-6 sm:p-7",
        tint === "white" ? "bg-white" : "bg-background",
        className,
      )}
    >
      {icon && <SpotTile icon={icon} tone={tone} size="lg" />}
      <h3 className={cn("font-display text-[1.1875rem] leading-tight font-bold text-night-950", icon && "mt-5")}>{title}</h3>
      <p className="mt-2 text-[0.9375rem] leading-relaxed text-night-600">{body}</p>
    </div>
  );
}

/**
 * A package with its starting price. Prices come from site.ts; a package
 * with no price set says it is priced after a free call.
 *
 * Plain cards sit side by side on /packages, so from two columns up the title
 * keeps room for two lines and the summary for as many as the longest one takes
 * at that width (four in the narrow three-column range). That way the divider
 * and the price line up across a row. Featured cards stand alone or in a pair,
 * and would only gain empty space.
 */
export function PackageCard({
  pkg,
  featured = false,
  showService = true,
  className,
}: {
  pkg: Package;
  featured?: boolean;
  /** Link to the package's service. Off on that service's own page. */
  showService?: boolean;
  className?: string;
}) {
  const price = priceText(pkg.slug, pkg.billing);
  const service = pkg.service ? serviceBySlug(pkg.service) : null;
  const billing = pkg.billing === "monthly" ? "Monthly" : pkg.billing === "project" ? "Fixed project" : "Free";
  const inRow = !featured;
  return (
    <div
      id={pkg.slug}
      className={cn(
        "relative flex h-full flex-col rounded-3xl border p-6 sm:p-7",
        featured ? "bg-deep border-night-800 text-white" : "border-mist-200 bg-white text-night-950",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <SpotTile icon={pkg.icon} tone={featured ? "white" : pkg.tone} size="lg" />
        <span
          className={cn(
            "rounded-full px-3 py-1 text-xs font-semibold",
            featured ? "bg-gold-400 text-night-950" : "bg-mist-100 text-night-700",
          )}
        >
          {billing}
        </span>
      </div>
      <h3 className={cn("mt-5 font-display text-display-4 font-bold", inRow && "md:min-h-[2lh]")}>{pkg.name}</h3>
      <p className={cn("mt-2 text-[0.9375rem] leading-relaxed", featured ? "text-white/80" : "text-night-600", inRow && "md:min-h-[3lh] lg:min-h-[4lh] xl:min-h-[3lh]")}>
        {pkg.summary}
      </p>
      <div className={cn("mt-5 border-t pt-5", featured ? "border-white/15" : "border-mist-200")}>
        <p className={cn("font-display font-bold", price.known ? "text-display-4" : "text-[1.0625rem]")}>
          {price.main}
          {price.per && <span className={cn("text-base font-semibold", featured ? "text-white/70" : "text-night-500")}>{price.per}</span>}
        </p>
        {price.others && <p className={cn("mt-1 text-sm", featured ? "text-white/70" : "text-night-500")}>Also {price.others}</p>}
        {pkg.timeline && (
          <p className={cn("mt-2 inline-flex items-center gap-1.5 text-sm font-medium", featured ? "text-gold-300" : "text-brand-700")}>
            <Clock className="size-4" aria-hidden /> {pkg.timeline}
          </p>
        )}
      </div>
      <ul className="mt-5 mb-6 grid gap-2.5">
        {pkg.includes.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-[0.9375rem] leading-snug">
            <Check className={cn("mt-0.5 size-4 shrink-0", featured ? "text-gold-400" : "text-brand-600")} strokeWidth={3} aria-hidden />
            <span className={featured ? "text-white/85" : "text-night-700"}>{item}</span>
          </li>
        ))}
      </ul>
      <p className={cn("mt-auto text-sm", featured ? "text-white/70" : "text-night-500")}>
        <span className="font-semibold">Best for:</span> {pkg.bestFor}
      </p>
      <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
        <Link
          href={pkg.slug === "growth-audit" ? "/growth-audit" : "/book"}
          className={cn(
            "inline-flex h-11 items-center gap-1.5 rounded-full px-5 text-[0.9375rem] font-semibold transition-colors outline-none focus-visible:ring-[3px]",
            featured
              ? "bg-gold-400 text-night-950 hover:bg-gold-300 focus-visible:ring-white/50"
              : "bg-night-950 text-white hover:bg-night-800 focus-visible:ring-ring/60",
          )}
        >
          {pkg.slug === "growth-audit" ? "Book your free audit" : "Talk to us about it"}
          <ArrowRight className="size-4" aria-hidden />
          <span className="sr-only"> ({pkg.name})</span>
        </Link>
        {service && showService && (
          <Link
            href={`/services/${service.slug}`}
            className={cn(
              "inline-flex h-11 items-center rounded-full text-[0.9375rem] font-semibold underline decoration-2 underline-offset-[6px] outline-none focus-visible:ring-[3px]",
              featured ? "text-white decoration-white/30 hover:decoration-white focus-visible:ring-white/50" : "text-brand-700 decoration-brand-700/25 hover:decoration-brand-600 focus-visible:ring-ring/60",
            )}
          >
            About {service.inText}
          </Link>
        )}
      </div>
    </div>
  );
}

/** A package in brief, linking to its full card on /packages. */
export function PackageMini({ pkg }: { pkg: Package }) {
  const price = priceText(pkg.slug, pkg.billing);
  const billing = pkg.billing === "monthly" ? "Monthly" : pkg.billing === "project" ? "Fixed project" : "Free";
  return (
    <div className="group relative flex h-full flex-col rounded-3xl border border-mist-200 bg-white p-6 transition-[transform,box-shadow] duration-300 focus-within:border-brand-400 hover:-translate-y-1 hover:shadow-card motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <div className="flex items-center justify-between gap-3">
        <SpotTile icon={pkg.icon} tone={pkg.tone} size="md" />
        <span className="rounded-full bg-mist-100 px-3 py-1 text-xs font-semibold text-night-700">{billing}</span>
      </div>
      <h3 className="mt-5 font-display text-[1.1875rem] leading-tight font-bold text-night-950">
        <Link
          href={`/packages#${pkg.slug}`}
          className="outline-none after:absolute after:inset-0 after:rounded-3xl focus-visible:after:ring-[3px] focus-visible:after:ring-ring/60"
        >
          {pkg.name}
        </Link>
      </h3>
      <p className="mt-2 mb-5 text-[0.9375rem] leading-relaxed text-night-600">{pkg.summary}</p>
      <div className="mt-auto border-t border-mist-200 pt-4">
        {/* The timeline never breaks across lines: when the row is too narrow, it moves under the price. */}
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1.5">
          <p className={cn("font-display font-bold text-night-950", price.known ? "text-[1.1875rem]" : "text-[0.9375rem]")}>
            {price.main}
            {price.per && <span className="text-sm font-semibold text-night-500">{price.per}</span>}
          </p>
          {pkg.timeline && (
            <p className="inline-flex shrink-0 items-center gap-1 text-sm font-medium whitespace-nowrap text-brand-700">
              <Clock className="size-3.5" aria-hidden /> {pkg.timeline}
            </p>
          )}
        </div>
        {price.others && <p className="mt-1 text-[0.8125rem] text-night-500">Also {price.others}</p>}
      </div>
    </div>
  );
}
