"use client";

import { useSyncExternalStore } from "react";

import { Tabs } from "@/components/ui/tabs";

/** From this width (Tailwind's lg) the tour's tabs are stacked; below it they sit in a row. */
const STACKED = "(min-width: 64rem)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(STACKED);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

const isStacked = () => window.matchMedia(STACKED).matches;

/**
 * Tabs whose arrow keys follow the layout: left and right while the tabs sit in
 * a row, up and down once they are stacked. Screen readers are told the same.
 */
export function TourTabs(props: Omit<React.ComponentProps<typeof Tabs>, "orientation">) {
  const stacked = useSyncExternalStore(subscribe, isStacked, () => false);
  return <Tabs {...props} orientation={stacked ? "vertical" : "horizontal"} />;
}
