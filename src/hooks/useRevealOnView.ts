/** @format */

import { useCallback } from "react";

/*
 * Reveal elements share one IntersectionObserver per threshold value rather than
 * creating a separate observer per component instance, avoiding redundant
 * observers on scroll while honoring each caller's threshold.
 */

const observers = new Map<number, IntersectionObserver>();

const reduceMotion =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function getObserver(threshold: number) {
  const existing = observers.get(threshold);
  if (existing) return existing;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;

        const element = entry.target as HTMLElement;
        element.classList.add("motion-reveal-visible");
        observer.unobserve(element);
      }
    },
    { threshold },
  );

  observers.set(threshold, observer);
  return observer;
}

export function useRevealOnView(threshold = 0.2) {
  return useCallback(
    (element: HTMLElement | null) => {
      if (!element) return;

      element.classList.add("motion-reveal");

      if (reduceMotion || typeof IntersectionObserver === "undefined") {
        element.classList.add("motion-reveal-visible");
        return;
      }

      getObserver(threshold).observe(element);
    },
    [threshold],
  );
}
