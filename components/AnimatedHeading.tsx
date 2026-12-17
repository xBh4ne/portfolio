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
  const words = text.split(" ");

  useEffect(() => {
    const heading = headingRef.current;
    if (!heading) return;

    const chars = Array.from(
      heading.querySelectorAll<HTMLElement>(".title-anim__char"),
    );

    const cancel = () => {
      for (const char of chars) {
        for (const animation of char.getAnimations()) animation.cancel();
      }
    };

    if (!enabled) {
      cancel();
      heading.classList.remove("is-pending");
      return;
    }

    if (
      chars.length === 0 ||
      typeof chars[0].animate !== "function" ||
      typeof IntersectionObserver === "undefined"
    ) {
      heading.classList.remove("is-pending");
      return;
    }

    let played = false;
    const play = () => {
      if (played) return;
      played = true;
      heading.classList.remove("is-pending");
      const ink = getComputedStyle(heading).color;

      chars.forEach((char, index) => {
        char.animate(
          [
            {
              opacity: 0.35,
              transform: "translate3d(0, 0.4em, 0)",
              color: "#d9a441",
            },
            { opacity: 1, transform: "none", color: ink },
          ],
          {
            duration: 820,
            delay: index * 38,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            fill: "backwards",
          },
        );
      });
    };

    const rect = heading.getBoundingClientRect();
    if (rect.bottom <= 0) {
      heading.classList.remove("is-pending");
      return;
    }
    if (rect.top < window.innerHeight * 0.82 && rect.bottom > 0) {
      play();
      return;
    }

    heading.classList.add("is-pending");
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          play();
        }
      },
      { rootMargin: "0px 0px -18% 0px", threshold: 0.01 },
    );
    observer.observe(heading);

    return () => {
      observer.disconnect();
      heading.classList.remove("is-pending");
    };
  }, [enabled]);

  return (
    <h2 ref={headingRef} className={className} aria-label={text}>
      {words.map((word, wordIndex) => (
        <span key={`${word}-${wordIndex}`} aria-hidden="true">
          <span className="title-anim__word">
            {Array.from(word).map((char, charIndex) => (
              <span className="title-anim__char" key={`${char}-${charIndex}`}>
                {char}
              </span>
            ))}
          </span>
          {wordIndex < words.length - 1 ? " " : null}
        </span>
      ))}
    </h2>
  );
}
