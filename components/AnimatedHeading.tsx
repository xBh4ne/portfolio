"use client";

import { Fragment, useEffect, useRef } from "react";
import { useMotionPreference } from "@/lib/motion-preference";

export type AnimatedHeadingLine = {
  text: string;
  className?: string;
};

type AnimatedHeadingProps = {
  text?: string;
  lines?: AnimatedHeadingLine[];
  className?: string;
};

export default function AnimatedHeading({
  text = "",
  lines,
  className = "",
}: AnimatedHeadingProps) {
  const { enabled } = useMotionPreference();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const resolvedLines = lines ?? [{ text }];
  const label = resolvedLines.map((line) => line.text).join(" ");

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

      chars.forEach((char, index) => {
        const targetColor = getComputedStyle(char).color;
        char.animate(
          [
            {
              opacity: 0.35,
              transform: "translate3d(0, 0.4em, 0)",
              color: "#d9a441",
            },
            { opacity: 1, transform: "none", color: targetColor },
          ],
          {
            duration: 820,
            delay: index * 30,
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

  let lineCursor = 0;

  return (
    <h2 ref={headingRef} className={className} aria-label={label}>
      {resolvedLines.map((line) => {
        const lineStart = lineCursor;
        lineCursor += line.text.length + 1;
        let wordCursor = lineStart;
        const words = line.text.split(" ");

        return (
          <span
            key={`line-${lineStart}`}
            className={
              line.className
                ? `title-anim__line ${line.className}`
                : "title-anim__line"
            }
            aria-hidden="true"
          >
            {words.map((word, wordIndex) => {
              const wordStart = wordCursor;
              wordCursor += word.length + 1;
              let charCursor = wordStart;

              return (
                <Fragment key={`word-${wordStart}`}>
                  <span className="title-anim__word">
                    {Array.from(word).map((char) => {
                      const charStart = charCursor;
                      charCursor += 1;
                      return (
                        <span
                          className="title-anim__char"
                          key={`char-${charStart}`}
                        >
                          {char}
                        </span>
                      );
                    })}
                  </span>
                  {wordIndex < words.length - 1 ? " " : null}
                </Fragment>
              );
            })}
          </span>
        );
      })}
    </h2>
  );
}
