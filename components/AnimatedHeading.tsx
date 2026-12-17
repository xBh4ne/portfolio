"use client";

import { type CSSProperties, Fragment, useRef } from "react";
import { useMotionPreference } from "@/lib/motion-preference";
import { useViewReveal } from "@/lib/use-view-reveal";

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
  useViewReveal(headingRef, enabled);
  const resolvedLines = lines ?? [{ text }];
  const label = resolvedLines.map((line) => line.text).join(" ");

  let lineCursor = 0;
  let charIndex = 0;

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
                      const delayIndex = charIndex;
                      charIndex += 1;
                      return (
                        <span
                          className="title-anim__char"
                          key={`char-${charStart}`}
                          style={{ "--char": delayIndex } as CSSProperties}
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
