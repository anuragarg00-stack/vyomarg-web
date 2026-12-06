"use client";

import { useEffect } from "react";

import { cn } from "@/lib/utils";

import { useShown } from "./useShown";

/** Fades and lifts its children into place the first time they scroll into view. */
export function Reveal({
  children,
  id,
  className,
  delay = 0,
  y = 24,
}: {
  children: React.ReactNode;
  id?: string;
  className?: string;
  /** In seconds. */
  delay?: number;
  /** How far it rises, in pixels. */
  y?: number;
}) {
  const ref = useShown<HTMLDivElement>();
  return (
    <div
      ref={ref}
      id={id}
      data-reveal=""
      className={className}
      style={{ "--delay": `${delay}s`, "--rise": `${y}px` } as React.CSSProperties}
    >
      {children}
    </div>
  );
}

/**
 * The same movement for what is on screen when the page opens. It is CSS alone,
 * so it never waits for JavaScript. `fade={false}` keeps the content visible
 * while it moves: use it for headlines and the main picture.
 */
export function Rise({
  children,
  id,
  className,
  delay = 0,
  y = 16,
  fade = true,
}: {
  children: React.ReactNode;
  id?: string;
  className?: string;
  delay?: number;
  y?: number;
  fade?: boolean;
}) {
  return (
    <div
      id={id}
      className={cn(fade ? "animate-rise" : "animate-lift", className)}
      style={{ "--delay": `${delay}s`, "--rise": `${y}px` } as React.CSSProperties}
    >
      {children}
    </div>
  );
}

/** A group whose children (each a `StaggerItem`) appear one after another. */
export function Stagger({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useShown<HTMLDivElement>();

  useEffect(() => {
    ref.current?.querySelectorAll<HTMLElement>("[data-stagger-item]").forEach((item, i) => {
      item.style.setProperty("--order", `${i}`);
    });
  }, [ref]);

  return (
    <div ref={ref} data-stagger="" className={className}>
      {children}
    </div>
  );
}

export function StaggerItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div data-stagger-item="" className={className}>
      {children}
    </div>
  );
}
