"use client";

import { type ComponentType, useEffect, useRef, useState } from "react";
import { useMotionPreference } from "@/lib/motion-preference";
import type { BlurTextProps } from "./BlurText";

type AnimatedTextProps = {
  text: string;
  className?: string;
  delay?: number;
};

export default function AnimatedText({
  text,
  className = "",
  delay = 38,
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
      trigger="view"
      threshold={0}
      rootMargin="0px 0px -18% 0px"
      delay={delay}
      stepDuration={0.6}
      easing={[0.22, 1, 0.36, 1]}
      animationFrom={{ opacity: 0, y: 14 }}
      animationTo={[{ opacity: 1, y: 0 }]}
    />
  );
}
