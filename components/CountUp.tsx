"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionPreference } from "@/lib/motion-preference";

function parseValue(value: string) {
  const match = value.match(/^(\D*)(\d+)(\D*)$/);
  if (!match) return null;
  return {
    prefix: match[1],
    target: Number(match[2]),
    suffix: match[3],
  };
}

export default function CountUp({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  const { enabled } = useMotionPreference();
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const parsed = parseValue(value);
    if (!enabled || !parsed) {
      setDisplay(value);
      return;
    }

    const element = ref.current;
    if (!element) return;

    let frame = 0;
    let started = false;

    const run = () => {
      started = true;
      const duration = 1500;
      const start = performance.now();
      setDisplay(`${parsed.prefix}0${parsed.suffix}`);

      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - (1 - progress) ** 4;
        setDisplay(
          `${parsed.prefix}${Math.round(parsed.target * eased)}${parsed.suffix}`,
        );
        if (progress < 1) frame = requestAnimationFrame(tick);
      };

      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !started) {
            run();
            observer.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -18% 0px", threshold: 0 },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [enabled, value]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
