"use client";

import { useEffect } from "react";
import { useMotionPreference } from "@/lib/motion-preference";

const SELECTOR = [
  ".reveal",
  ".reveal-up",
  ".reveal-left",
  ".reveal-right",
  ".reveal-scale",
  ".reveal-blur",
  ".reveal-tilt",
  ".reveal-clip",
].join(",");

type RevealKind = "up" | "left" | "right" | "scale" | "blur" | "tilt" | "clip";

const KIND_CLASS: Array<[RevealKind, string]> = [
  ["up", "reveal-up"],
  ["left", "reveal-left"],
  ["right", "reveal-right"],
  ["scale", "reveal-scale"],
  ["blur", "reveal-blur"],
  ["tilt", "reveal-tilt"],
  ["clip", "reveal-clip"],
  ["up", "reveal"],
];

const FRAMES: Record<RevealKind, Keyframe[]> = {
  up: [
    { opacity: 0, transform: "translate3d(0, 30px, 0) scale(0.985)" },
    { opacity: 1, transform: "none" },
  ],
  left: [
    { opacity: 0, transform: "translate3d(-46px, 0, 0)" },
    { opacity: 1, transform: "none" },
  ],
  right: [
    { opacity: 0, transform: "translate3d(46px, 0, 0)" },
    { opacity: 1, transform: "none" },
  ],
  scale: [
    { opacity: 0, transform: "translate3d(0, 26px, 0) scale(0.93)" },
    { opacity: 1, transform: "none" },
  ],
  blur: [
    { opacity: 0, transform: "translate3d(0, 20px, 0)", filter: "blur(9px)" },
    { opacity: 1, transform: "none", filter: "blur(0px)" },
  ],
  tilt: [
    {
      opacity: 0,
      transform: "translate3d(0, 32px, 0) rotate(2deg) scale(0.95)",
    },
    { opacity: 1, transform: "none" },
  ],
  clip: [{ clipPath: "inset(0 0 86% 0)" }, { clipPath: "inset(0 0 0 0)" }],
};

const DURATION = 800;
const EASING = "cubic-bezier(0.22, 1, 0.36, 1)";
const TRIGGER_RATIO = 0.82;

type RevealEntry = {
  animation: Animation;
  revealed: boolean;
};

export default function RevealController() {
  const { enabled } = useMotionPreference();

  useEffect(() => {
    if (!enabled) return;
    if (
      typeof IntersectionObserver === "undefined" ||
      typeof Element.prototype.animate !== "function"
    ) {
      return;
    }

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(SELECTOR),
    );
    if (elements.length === 0) return;

    const entries = new Map<HTMLElement, RevealEntry>();
    const threshold = () => window.innerHeight * TRIGGER_RATIO;

    for (const element of elements) {
      const kind =
        KIND_CLASS.find(([, className]) =>
          element.classList.contains(className),
        )?.[0] ?? "up";

      let animation: Animation;
      try {
        animation = element.animate(FRAMES[kind], {
          duration: DURATION,
          easing: EASING,
          fill: "both",
        });
      } catch {
        continue;
      }

      animation.pause();
      const rect = element.getBoundingClientRect();
      if (rect.bottom <= 0) {
        animation.currentTime = DURATION;
        entries.set(element, { animation, revealed: true });
      } else if (rect.top < threshold()) {
        animation.currentTime = 0;
        animation.play();
        entries.set(element, { animation, revealed: true });
      } else {
        animation.currentTime = 0;
        entries.set(element, { animation, revealed: false });
      }
    }

    const observer = new IntersectionObserver(
      (observed) => {
        for (const entry of observed) {
          const element = entry.target as HTMLElement;
          const state = entries.get(element);
          if (!state) continue;
          const { animation } = state;

          if (entry.isIntersecting) {
            if (!state.revealed) {
              state.revealed = true;
              animation.playbackRate = 1;
              animation.play();
            }
          } else if (entry.boundingClientRect.top >= threshold()) {
            if (state.revealed) {
              state.revealed = false;
              animation.reverse();
            }
          } else if (!state.revealed) {
            state.revealed = true;
            animation.finish();
          }
        }
      },
      { rootMargin: "0px 0px -18% 0px", threshold: 0 },
    );

    for (const element of entries.keys()) observer.observe(element);

    const revealRemainingAtBottom = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (window.scrollY < maxScroll - 2) return;
      for (const state of entries.values()) {
        if (state.revealed) continue;
        state.revealed = true;
        state.animation.playbackRate = 1;
        state.animation.play();
      }
    };

    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        revealRemainingAtBottom();
      });
    };
    revealRemainingAtBottom();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      observer.disconnect();
      for (const { animation } of entries.values()) animation.cancel();
    };
  }, [enabled]);

  return null;
}
