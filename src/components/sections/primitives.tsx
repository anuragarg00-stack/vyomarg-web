import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";

import { SpotTile, type SpotIcon } from "@/components/illustrations/spots";
import { HandNote } from "@/components/motion/Doodles";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

/*
 * Shared section pieces. One type scale and one spacing rhythm for every page:
 * eyebrow → display heading → lead, then content 48–64px below.
 */

export function Eyebrow({
  children,
  icon,
  tone = "light",
  className,
}: {
  children: React.ReactNode;
  icon?: React.ReactNode;
  tone?: "light" | "dark" | "gold" | "blush";
  className?: string;
}) {
  return (
    <span
      className={cn(
<<<<<<< HEAD
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.8125rem] font-semibold text-balance",
=======
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.8125rem] font-semibold",
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
        tone === "light" && "bg-brand-100 text-brand-800",
        tone === "gold" && "bg-gold-100 text-gold-900",
        tone === "blush" && "bg-blush-100 text-blush-900",
        tone === "dark" && "border border-white/15 bg-white/10 text-white",
        className,
      )}
    >
      {icon}
      {children}
    </span>
  );
}

/** A small round spot that sits at the start of an eyebrow pill. */
export function EyebrowSpot({ icon }: { icon: SpotIcon }) {
  return <SpotTile icon={icon} size="xs" tone="white" className="-my-1 -ml-2 size-7 rounded-full p-1" />;
}

export function SectionHeading({
  eyebrow,
  note,
  title,
  lead,
  align = "center",
  tone = "light",
  as: Tag = "h2",
  id,
  className,
}: {
  id?: string;
  eyebrow?: React.ReactNode;
  /** A short handwritten aside above the heading. */
  note?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  align?: "center" | "left";
  tone?: "light" | "dark";
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "mx-auto max-w-3xl items-center text-center" : "max-w-2xl items-start",
        className,
      )}
    >
      {eyebrow && (typeof eyebrow === "string" ? <Eyebrow tone={dark ? "dark" : "light"}>{eyebrow}</Eyebrow> : eyebrow)}
      {note && (
        <HandNote tone={tone} className={cn("-mb-2", align === "center" && "sm:-translate-x-[18%]")}>
          {note}
        </HandNote>
      )}
      <Tag id={id} className={cn("font-display text-display-2 font-bold", dark ? "text-white" : "text-night-950")}>
        {title}
      </Tag>
<<<<<<< HEAD
      {lead && <p className={cn("text-lead", align === "center" && "text-balance", dark ? "text-white/75" : "text-night-600")}>{lead}</p>}
=======
      {lead && <p className={cn("text-lead", dark ? "text-white/75" : "text-night-600")}>{lead}</p>}
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
    </Reveal>
  );
}

export function CheckList({
  items,
  tone = "light",
  className,
}: {
  items: readonly string[];
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <ul className={cn("grid gap-3", className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span
            className={cn(
              "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full",
              dark ? "bg-gold-400 text-night-950" : "bg-brand-500 text-white",
            )}
          >
            <Check className="size-3" strokeWidth={3} aria-hidden />
          </span>
          <span className={cn("text-[0.9875rem] leading-relaxed", dark ? "text-white/85" : "text-night-700")}>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** An inline link with a sliding arrow. */
export function ArrowLink({
  href,
  children,
  tone = "light",
  className,
}: {
  href: string;
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-1.5 rounded-sm text-[0.9375rem] font-semibold underline decoration-2 underline-offset-[6px] transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60",
        tone === "dark"
          ? "text-gold-300 decoration-gold-300/40 hover:text-gold-200 hover:decoration-gold-200"
          : "text-brand-700 decoration-brand-700/25 hover:text-brand-600 hover:decoration-brand-600",
        className,
      )}
    >
      {children}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
    </Link>
  );
}
<<<<<<< HEAD
=======

const PANEL_TONE = {
  mist: "bg-mist-100 border-mist-200",
  gold: "bg-gold-50 border-gold-100",
  blush: "bg-blush-50 border-blush-100",
  white: "bg-white border-mist-200",
} as const;

export type PanelTone = keyof typeof PANEL_TONE;

/** A soft tinted panel that holds a product picture. */
export function Stage({
  tone = "mist",
  children,
  className,
}: {
  tone?: PanelTone;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("relative overflow-hidden rounded-[2rem] border p-4 sm:p-8 lg:p-10", PANEL_TONE[tone], className)}>
      {children}
    </div>
  );
}

/** Goes with every picture of the product. */
export function SampleNote({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <p className={cn("text-xs", tone === "dark" ? "text-white/70" : "text-night-500", className)}>
      Pictures show invented companies and sample figures.
    </p>
  );
}
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
