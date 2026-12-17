"use client";

import { type RefObject, useEffect } from "react";

export function useViewReveal(
  ref: RefObject<HTMLElement | null>,
  enabled: boolean,
  triggerRatio = 0.82,
) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const clearInstant = () => element.classList.remove("title-anim--instant");
    const pending = () => element.classList.add("is-pending");
    const revealed = () => element.classList.remove("is-pending");

    if (!enabled || typeof IntersectionObserver === "undefined") {
      clearInstant();
      revealed();
      return;
    }

    let frameOne = 0;
    let frameTwo = 0;
    let ready = false;
    const threshold = () => window.innerHeight * triggerRatio;
    const rect = element.getBoundingClientRect();

    if (rect.bottom <= 0) {
      clearInstant();
      revealed();
      ready = true;
    } else if (rect.top < threshold()) {
      element.classList.add("title-anim--instant");
      pending();
      void element.offsetWidth;
      frameOne = requestAnimationFrame(() => {
        clearInstant();
        frameTwo = requestAnimationFrame(() => {
          revealed();
          ready = true;
        });
      });
    } else {
      element.classList.add("title-anim--instant");
      pending();
      void element.offsetWidth;
      frameOne = requestAnimationFrame(() => {
        clearInstant();
        ready = true;
      });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!ready) return;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            revealed();
          } else if (entry.boundingClientRect.top >= threshold()) {
            pending();
          } else {
            revealed();
          }
        }
      },
      { rootMargin: "0px 0px -18% 0px", threshold: 0 },
    );
    observer.observe(element);

    return () => {
      cancelAnimationFrame(frameOne);
      cancelAnimationFrame(frameTwo);
      observer.disconnect();
      clearInstant();
      revealed();
    };
  }, [ref, enabled, triggerRatio]);
}
