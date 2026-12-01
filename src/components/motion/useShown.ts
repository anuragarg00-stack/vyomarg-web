"use client";

import { useEffect, useRef } from "react";

/**
 * Marks an element with `data-shown` the first time it scrolls into view. The
 * "Motion" section of globals.css does the rest.
 *
 * `inset` is how far up the window the element's top must come, as a share of
 * its height, so things start moving once they can be seen.
 */
export function useShown<T extends Element>(inset = 0.08) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // The page's JavaScript is running, so hidden content can be trusted to
    // appear. See MOTION_SCRIPT in layout.tsx.
    document.documentElement.dataset.ready = "";
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        el.setAttribute("data-shown", "");
        observer.disconnect();
      },
      { rootMargin: `0px 0px -${Math.round(inset * 100)}% 0px` },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [inset]);

  return ref;
}
