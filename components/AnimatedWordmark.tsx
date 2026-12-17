"use client";

import { type CSSProperties, useRef } from "react";
import { useMotionPreference } from "@/lib/motion-preference";
import { useViewReveal } from "@/lib/use-view-reveal";

export default function AnimatedWordmark({ text }: { text: string }) {
  const { enabled } = useMotionPreference();
  const wordmarkRef = useRef<HTMLDivElement>(null);
  useViewReveal(wordmarkRef, enabled);

  const words = text.split(" ");
  let letterIndex = 0;

  return (
    <div ref={wordmarkRef} className="footer__wordmark" aria-hidden="true">
      {words.map((word) => {
        const wordStart = letterIndex;

        return (
          <span className="footer__word" key={`${word}-${wordStart}`}>
            {Array.from(word).map((char) => {
              const index = letterIndex;
              letterIndex += 1;
              return (
                <span
                  className="footer__letter"
                  key={`${char}-${index}`}
                  style={{ "--i": index } as CSSProperties}
                >
                  {char}
                </span>
              );
            })}
          </span>
        );
      })}
    </div>
  );
}
