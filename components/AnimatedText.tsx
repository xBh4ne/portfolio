"use client";

import { type ComponentType, useEffect, useRef, useState } from "react";
import { useMotionPreference } from "@/lib/motion-preference";
import type { BlurTextProps } from "./BlurText";

type AnimatedTextProps = {
  text: string;
  className?: string;
  effect?: BlurTextProps["effect"];
  direction?: BlurTextProps["direction"];
  delay?: number;
  blur?: number;
  distance?: number;
};

export default function AnimatedText({
  text,
  className = "",
  effect = "blur",
  direction = "bottom",
  delay = 55,
  blur = 8,
  distance = 26,
}: AnimatedTextProps) {
  const { enabled } = useMotionPreference();
  const fallbackRef = useRef<HTMLParagraphElement>(null);
  const [Component, setComponent] =
    useState<ComponentType<BlurTextProps> | null>(null);

  useEffect(() => {
    if (!enabled) {
      setComponent(null);
      return;
    }

    let cancelled = false;
    const load = () => {
      void import("./BlurText").then((module) => {
        if (!cancelled) setComponent(() => module.default);
      });
    };

    const node = fallbackRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      load();
      return () => {
        cancelled = true;
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          load();
        }
      },
      { rootMargin: "400px 0px" },
    );
    observer.observe(node);

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [enabled]);

  if (!enabled || !Component) {
    return (
      <p ref={fallbackRef} className={className}>
        {text}
      </p>
    );
  }

  return (
    <Component
      text={text}
      className={className}
      animateBy="words"
      effect={effect}
      direction={direction}
      delay={delay}
      blur={blur}
      distance={distance}
      trigger="view"
      stepDuration={0.55}
    />
  );
}
