"use client";

import type Lenis from "lenis";
import { useEffect } from "react";
import { useMotionPreference } from "@/lib/motion-preference";
import { setSmoothScrollInstance } from "@/lib/smooth-scroll";

export default function SmoothScroll() {
  const { enabled } = useMotionPreference();

  useEffect(() => {
    if (!enabled) {
      setSmoothScrollInstance(null);
      return;
    }

    let cancelled = false;
    let lenis: Lenis | null = null;
    let onClick: ((event: MouseEvent) => void) | null = null;

    void import("lenis")
      .then(({ default: LenisClass }) => {
        if (cancelled) return;

        const instance = new LenisClass({
          autoRaf: true,
          lerp: 0.1,
          smoothWheel: true,
          syncTouch: false,
          wheelMultiplier: 1,
          autoResize: true,
          respectReducedMotion: false,
        });

        lenis = instance;
        setSmoothScrollInstance(instance);

        onClick = (event: MouseEvent) => {
          if (
            event.defaultPrevented ||
            event.button !== 0 ||
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey
          ) {
            return;
          }

          const target = event.target;
          if (!(target instanceof Element)) return;

          const link = target.closest<HTMLAnchorElement>('a[href^="#"]');
          if (!link || link.classList.contains("skip-link")) return;

          const hash = link.getAttribute("href");
          if (!hash || hash.length < 2) return;

          const section = document.getElementById(hash.slice(1));
          if (!section) return;

          event.preventDefault();
          section.setAttribute("tabindex", "-1");
          section.focus({ preventScroll: true });
          instance.scrollTo(section, { duration: 1.15 });
          window.history.replaceState(null, "", hash);
        };

        document.addEventListener("click", onClick);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      if (onClick) document.removeEventListener("click", onClick);
      setSmoothScrollInstance(null);
      lenis?.destroy();
      lenis = null;
    };
  }, [enabled]);

  return null;
}
