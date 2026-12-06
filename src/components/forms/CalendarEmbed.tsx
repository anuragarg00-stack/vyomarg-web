"use client";

import { CalendarDays, ExternalLink } from "lucide-react";
import Link from "next/link";
import * as React from "react";

import { Button } from "@/components/ui/button";
import { bookingProvider } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * The booking calendar (Calendly or Cal.com). It comes from another company, so
 * it loads only when the visitor asks for it: until then, nothing is sent to
 * that service and no cookies are set.
 */
export function CalendarEmbed({ url, tone = "light", className }: { url: string; tone?: "light" | "dark"; className?: string }) {
  const [open, setOpen] = React.useState(false);
  const frameRef = React.useRef<HTMLIFrameElement>(null);
  const provider = bookingProvider(url);
  const dark = tone === "dark";

  React.useEffect(() => {
    if (open) frameRef.current?.focus();
  }, [open]);

  if (open) {
    return (
      <div className={cn("overflow-hidden rounded-3xl bg-white shadow-float", className)}>
        <iframe
          ref={frameRef}
          src={url}
          title="Choose a time for your call"
          className="block h-[46rem] w-full border-0"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex flex-col items-center gap-4 rounded-3xl border p-8 text-center sm:p-10",
        dark ? "border-white/15 bg-white/5 text-white" : "border-mist-200 bg-white text-night-950",
        className,
      )}
    >
      <span className={cn("grid size-14 place-items-center rounded-2xl", dark ? "bg-gold-400 text-night-950" : "bg-brand-100 text-brand-700")}>
        <CalendarDays className="size-7" aria-hidden />
      </span>
      <p className="font-display text-display-4 font-bold">Pick a time that suits you</p>
      <p className={cn("max-w-md text-[0.9375rem] leading-relaxed", dark ? "text-white/75" : "text-night-600")}>
        The calendar is run by {provider}. It loads only when you open it, and the times are shown in your own time zone.
        Our{" "}
        <Link
          href="/privacy"
          className={cn(
            "font-medium underline underline-offset-4",
            dark ? "text-white hover:text-gold-300" : "text-brand-700 hover:text-brand-600",
          )}
        >
          privacy policy
        </Link>{" "}
        explains what happens to your booking.
      </p>
      <div className="mt-2 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
        <Button size="lg" variant={dark ? "gold" : "default"} onClick={() => setOpen(true)}>
          Show the calendar
        </Button>
        <Button asChild size="lg" variant={dark ? "glass" : "outline"}>
          <a href={url} target="_blank" rel="noopener noreferrer">
            Open in a new tab <ExternalLink aria-hidden />
            <span className="sr-only"> (opens a new tab)</span>
          </a>
        </Button>
      </div>
    </div>
  );
}
