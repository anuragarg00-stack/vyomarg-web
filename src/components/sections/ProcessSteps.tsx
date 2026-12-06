import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import type { Point } from "@/lib/content/types";
import { cn } from "@/lib/utils";

/*
 * The dashed line joining the numbers on wide screens. Each card draws its own
 * piece, level with the middle of its number (1.5rem padding + half of the
 * 3.5rem circle, less half the 2px line), out to the middle of the gap beside
 * it, so the pieces meet between the cards and the line appears with them. The
 * numbers sit on top of it.
 */
const LINK = "pointer-events-none absolute top-[calc(3.25rem_-_1px)] hidden border-t-2 border-dashed border-mist-300 lg:block";

/** Steps in a row, joined by a dashed line on wide screens. Made for four. */
export function ProcessSteps({ steps, className }: { steps: Point[]; className?: string }) {
  return (
    <Stagger className={className}>
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <li key={step.title}>
            <StaggerItem className="relative flex h-full flex-col items-start rounded-3xl border border-mist-200 bg-white p-6 lg:items-center lg:text-center">
              {/* Half of gap-4 (1rem) past the card's edge, plus its 1px border. */}
              {i > 0 && <span aria-hidden className={cn(LINK, "right-1/2 -left-[calc(0.5rem_+_1px)]")} />}
              {i < steps.length - 1 && <span aria-hidden className={cn(LINK, "-right-[calc(0.5rem_+_1px)] left-1/2")} />}
              <span className="relative grid size-14 place-items-center rounded-full border-[3px] border-night-950 bg-gold-400 font-display text-xl font-bold text-night-950 shadow-[3px_4px_0_var(--color-night-950)]">
                {i + 1}
              </span>
              <h3 className="mt-5 font-display text-[1.1875rem] leading-tight font-bold text-night-950">{step.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-night-600">{step.body}</p>
            </StaggerItem>
          </li>
        ))}
      </ol>
    </Stagger>
  );
}
