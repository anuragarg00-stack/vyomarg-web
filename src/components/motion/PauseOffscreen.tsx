"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Pauses the endless decorative animations in parts of the page that can't be
 * seen, so an idle page stops redrawing. Each top-level part of <main>, and the
 * footer, gets `data-offscreen` while it is off screen, and a rule in
 * globals.css pauses the CSS animations inside it. SVG animations
 * (<animateMotion>) don't follow CSS, so they are paused here. It runs again on
 * each new page. Mount it once, in the root layout.
 */
export function PauseOffscreen() {
  const pathname = usePathname();

  useEffect(() => {
    const parts = Array.from(document.querySelectorAll<HTMLElement>("main > *, body > footer"));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          target.toggleAttribute("data-offscreen", !isIntersecting);
          target.querySelectorAll("svg").forEach((svg) => {
            if (!svg.querySelector("animateMotion")) return;
            if (isIntersecting) svg.unpauseAnimations();
            else svg.pauseAnimations();
          });
        }
      },
      // Start again a little before a part scrolls into view.
      { rootMargin: "200px 0px" },
    );
    parts.forEach((part) => observer.observe(part));
    return () => {
      observer.disconnect();
      parts.forEach((part) => {
        part.removeAttribute("data-offscreen");
        part.querySelectorAll("svg").forEach((svg) => svg.unpauseAnimations());
      });
    };
  }, [pathname]);

  return null;
}
