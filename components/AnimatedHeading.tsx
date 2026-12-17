"use client";

import { useEffect, useRef } from "react";
import { useMotionPreference } from "@/lib/motion-preference";

type AnimatedHeadingProps = {
  text: string;
  className?: string;
};

export default function AnimatedHeading({
  text,
  className = "",
}: AnimatedHeadingProps) {
  const { enabled } = useMotionPreference();
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const heading = headingRef.current;
    if (!heading) return;

    if (!enabled) {
      for (const animation of heading.getAnimations()) animation.cancel();
      return;
    }

    let played = false;
    const play = () => {
      if (played) return;
      played = true;
      if (typeof heading.animate !== "function") return;
      heading.animate(
        [
          { opacity: 0.25, transform: "translate3d(0, 14px, 0)" },
          { opacity: 1, transform: "none" },
        ],
        {
          duration: 600,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        },
      );
    };

    const rect = heading.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      play();
      return;
    }

    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          play();
        }
      },
      { rootMargin: "0px 0px 18% 0px", threshold: 0.05 },
    );
    observer.observe(heading);

    return () => observer.disconnect();
  }, [enabled]);

  return (
    <h2 ref={headingRef} className={className}>
      {text}
    </h2>
  );
}
