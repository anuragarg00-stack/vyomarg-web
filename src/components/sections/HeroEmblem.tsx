import { OrbitRing, Starfield } from "@/components/illustrations/Sky";
import type { SpotIcon } from "@/components/illustrations/spots";
import { cn } from "@/lib/utils";

/**
 * The picture beside a service, solution or industry heading: its spot in a
 * ring on a night-sky panel, with a few of the things it covers below.
 */
export function HeroEmblem({
  icon: Icon,
  chips = [],
  quote,
  className,
}: {
  icon: SpotIcon;
  chips?: string[];
  /** Words in a speech bubble above the picture (the client's own words, on solution pages). */
  quote?: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn("bg-deep relative isolate flex flex-col items-center overflow-hidden rounded-[2rem] px-6 py-12 text-white sm:px-10 sm:py-14", className)}
    >
      <Starfield quiet className="-z-20" />
      <div aria-hidden className="bg-glow pointer-events-none absolute inset-0 -z-10 opacity-70" />
      <OrbitRing className="top-[44%] left-1/2 -z-10 w-[150%] max-w-[44rem] -translate-x-1/2 -translate-y-1/2" />
      {quote && (
        <p className="relative mb-8 max-w-sm -rotate-2 rounded-3xl rounded-bl-md border-[3px] border-night-950 bg-white px-5 py-3 text-center font-hand text-[1.6rem] leading-tight font-bold text-night-950 shadow-[4px_5px_0_var(--color-night-950)] sm:text-[1.9rem]">
          &ldquo;{quote}&rdquo;
        </p>
      )}
      <span className="grid size-36 place-items-center rounded-full border-[3px] border-night-950 bg-white p-6 shadow-[5px_6px_0_var(--color-night-950)] [--spot-tile:var(--color-white)] sm:size-44 sm:p-8">
        <Icon className="size-full" />
      </span>
      {chips.length > 0 && (
        <ul className="mt-9 flex max-w-md flex-wrap justify-center gap-2">
          {chips.map((chip) => (
            <li key={chip} className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[0.8125rem] font-semibold text-white backdrop-blur-sm">
              {chip}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
