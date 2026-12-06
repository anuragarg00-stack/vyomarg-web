"use client";

import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

/** The light stays level with this point, as a share of the window's height. */
const LEVEL = 0.6;

/**
 * A path down the page. It fills as you scroll past its children, with a light
 * at the tip. It only moves when the page does; with reduced motion the whole
 * path is shown at once. On wide screens it runs down the middle, and on
 * narrow ones down the left.
 */
export function TravelLine({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const { top, height } = el.getBoundingClientRect();
      const travelled = height > 0 ? (window.innerHeight * LEVEL - top) / height : 0;
      el.style.setProperty("--travelled", Math.min(1, Math.max(0, travelled)).toFixed(4));
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(measure);
    };
    measure();
    const resized = new ResizeObserver(schedule);
    resized.observe(el);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      resized.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div ref={ref} className={cn("relative", className)}>
      <div aria-hidden className="absolute inset-y-0 left-7 w-1 -translate-x-1/2 rounded-full bg-mist-200 lg:left-1/2">
        <div
          style={{ transform: "scaleY(var(--travelled, 0))" }}
          className="absolute inset-0 origin-top rounded-full bg-gradient-to-b from-brand-500 via-gold-400 to-spark-500 motion-reduce:!transform-none"
        />
        <span
          style={{ top: "calc(var(--travelled, 0) * 100%)" }}
          className="absolute left-1/2 size-5 -translate-x-1/2 -translate-y-1/2 motion-reduce:hidden"
        >
          <span className="absolute -inset-2.5 rounded-full bg-spark-500/20" />
          <span className="absolute inset-0 rounded-full border-[5px] border-spark-500 bg-white" />
        </span>
      </div>
      {children}
    </div>
  );
}
