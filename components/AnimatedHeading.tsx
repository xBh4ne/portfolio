"use client";

import { type ComponentType, useEffect, useRef, useState } from "react";
import { useMotionPreference } from "@/lib/motion-preference";
import type { ScrollFloatProps } from "./ScrollFloat";

type AnimatedHeadingProps = {
  text: string;
  className?: string;
  effect?: ScrollFloatProps["effect"];
  splitBy?: ScrollFloatProps["splitBy"];
  order?: ScrollFloatProps["order"];
  stagger?: number;
  smoothing?: number;
  fromColor?: string;
};

export default function AnimatedHeading({
  text,
  className = "",
  effect = "float",
  splitBy = "chars",
  order = "start",
  stagger = 0.035,
  smoothing = 0.4,
  fromColor = "#d9a441",
}: AnimatedHeadingProps) {
  const { enabled } = useMotionPreference();
  const fallbackRef = useRef<HTMLHeadingElement>(null);
  const [Component, setComponent] =
    useState<ComponentType<ScrollFloatProps> | null>(null);

  useEffect(() => {
    if (!enabled) {
      setComponent(null);
      return;
    }

    let cancelled = false;
    const load = () => {
      void import("./ScrollFloat").then((module) => {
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
      { rootMargin: "500px 0px" },
    );
    observer.observe(node);

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [enabled]);

  if (!enabled || !Component) {
    return (
      <h2 ref={fallbackRef} className={className}>
        {text}
      </h2>
    );
  }

  return (
    <Component
      containerClassName={className}
      textClassName="scroll-float__text"
      effect={effect}
      splitBy={splitBy}
      order={order}
      stagger={stagger}
      smoothing={smoothing}
      fromColor={fromColor}
    >
      {text}
    </Component>
  );
}
