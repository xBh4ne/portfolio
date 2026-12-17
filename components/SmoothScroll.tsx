"use client";

import type Lenis from "lenis";
import { useEffect, useRef } from "react";
import { useMotionPreference } from "@/lib/motion-preference";
import { setSmoothScrollInstance } from "@/lib/smooth-scroll";

function getHashSection(): HTMLElement | null {
  const hash = window.location.hash;
  if (!hash || hash.length < 2) return null;
  let id = hash.slice(1);
  try {
    id = decodeURIComponent(id);
  } catch {
    // Keep the raw hash when it is not valid percent-encoding.
  }
  return document.getElementById(id);
}

export default function SmoothScroll() {
  const { enabled } = useMotionPreference();
  const initialHashHandled = useRef(false);

  useEffect(() => {
    if (!enabled) {
      setSmoothScrollInstance(null);
      return;
    }

    let cancelled = false;
    let lenis: Lenis | null = null;
    let onClick: ((event: MouseEvent) => void) | null = null;
    let onHashChange: (() => void) | null = null;
    let onLoad: (() => void) | null = null;
    let markInteracted: (() => void) | null = null;
    let interacted = false;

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

        const scrollToCurrentHash = (smooth: boolean) => {
          const section = getHashSection();
          if (!section) return;
          if (smooth) instance.scrollTo(section, { duration: 1.15 });
          else instance.scrollTo(section, { immediate: true });
        };

        if (!initialHashHandled.current) {
          initialHashHandled.current = true;
          if (window.location.hash) {
            interacted = false;
            markInteracted = () => {
              interacted = true;
            };
            for (const type of [
              "wheel",
              "touchstart",
              "keydown",
              "pointerdown",
            ]) {
              window.addEventListener(type, markInteracted, {
                passive: true,
              });
            }
            // Realign after Lenis has taken control and again once assets settled.
            requestAnimationFrame(() => {
              if (!interacted) scrollToCurrentHash(false);
            });
            if (document.readyState !== "complete") {
              onLoad = () => {
                if (!interacted) scrollToCurrentHash(false);
              };
              window.addEventListener("load", onLoad, { once: true });
            }
          }
        }

        onHashChange = () => {
          scrollToCurrentHash(true);
        };
        window.addEventListener("hashchange", onHashChange);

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
      if (onHashChange) window.removeEventListener("hashchange", onHashChange);
      if (onLoad) window.removeEventListener("load", onLoad);
      if (markInteracted) {
        for (const type of ["wheel", "touchstart", "keydown", "pointerdown"]) {
          window.removeEventListener(type, markInteracted);
        }
      }
      setSmoothScrollInstance(null);
      lenis?.destroy();
      lenis = null;
    };
  }, [enabled]);

  return null;
}
