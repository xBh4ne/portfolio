"use client";

import { Fragment, useEffect, useRef } from "react";
import { useMotionPreference } from "@/lib/motion-preference";

type KineticTitleProps = {
  partOne: string;
  highlight: string;
  partTwo: string;
};

type LineConfig = {
  text: string;
  rowClass: string;
  mode: "wave" | "pointer";
};

function renderWords(
  line: LineConfig,
  startIndex: number,
  register: (el: HTMLSpanElement | null) => void,
) {
  const words = line.text.split(" ");
  let charIndex = startIndex;
  let lineIndex = 0;

  return words.map((word, wordIndex) => {
    const wordStart = charIndex;
    const chars = Array.from(word).map((char) => {
      const index = charIndex;
      const localIndex = lineIndex;
      charIndex += 1;
      lineIndex += 1;
      const isPointer = line.mode === "pointer";
      return (
        <span
          key={`${char}-${index}`}
          ref={isPointer ? register : undefined}
          className={
            line.mode === "wave" ? "char char--wave" : "char char--pointer"
          }
          style={
            {
              "--char": index,
              "--char-line": localIndex,
            } as React.CSSProperties
          }
        >
          <span className="char__in">{char}</span>
        </span>
      );
    });

    return (
      <Fragment key={`${word}-${wordStart}`}>
        <span className="char-word">{chars}</span>
        {wordIndex < words.length - 1 ? " " : null}
      </Fragment>
    );
  });
}

export default function KineticTitle({
  partOne,
  highlight,
  partTwo,
}: KineticTitleProps) {
  const { enabled } = useMotionPreference();
  const titleRef = useRef<HTMLHeadingElement>(null);
  const pointerChars = useRef<HTMLSpanElement[]>([]);
  const frameRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });

  const lines: LineConfig[] = [
    {
      text: partOne,
      rowClass: "hero__title-row--kicker",
      mode: "wave",
    },
    {
      text: highlight,
      rowClass: "hero__title-row--display",
      mode: "pointer",
    },
    {
      text: partTwo,
      rowClass: "hero__title-row--sub",
      mode: "pointer",
    },
  ];

  useEffect(() => {
    const title = titleRef.current;
    const chars = pointerChars.current.filter(
      (element): element is HTMLSpanElement => element !== null,
    );
    if (!enabled || !title || chars.length === 0) {
      for (const char of chars) {
        char.style.transform = "";
        char.classList.remove("is-near");
      }
      return;
    }

    let rects = chars.map((char) => char.getBoundingClientRect());

    const refreshRects = () => {
      rects = chars.map((char) => char.getBoundingClientRect());
    };

    const reset = () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
        frameRef.current = 0;
      }
      for (const char of chars) {
        char.style.transform = "";
        char.classList.remove("is-near");
      }
    };

    const paint = () => {
      frameRef.current = 0;
      const { x, y } = pointerRef.current;
      const radius = 150;

      chars.forEach((char, index) => {
        const rect = rects[index];
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const dx = x - centerX;
        const dy = y - centerY;
        const distance = Math.hypot(dx, dy);
        const influence = Math.max(0, 1 - distance / radius);

        if (influence > 0) {
          const lift = -influence * 16;
          const shift = (dx / radius) * influence * 9;
          const rotate = (dx / radius) * influence * 4;
          char.style.transform = `translate3d(${shift.toFixed(2)}px, ${lift.toFixed(2)}px, 0) rotate(${rotate.toFixed(2)}deg)`;
          char.classList.toggle("is-near", influence > 0.42);
        } else {
          char.style.transform = "";
          char.classList.remove("is-near");
        }
      });
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointerRef.current = { x: event.clientX, y: event.clientY };
      if (frameRef.current === 0)
        frameRef.current = requestAnimationFrame(paint);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("resize", refreshRects, { passive: true });
    window.addEventListener("scroll", refreshRects, { passive: true });
    title.addEventListener("pointerleave", reset);
    refreshRects();

    return () => {
      reset();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", refreshRects);
      window.removeEventListener("scroll", refreshRects);
      title.removeEventListener("pointerleave", reset);
    };
  }, [enabled]);

  let cursor = 0;

  return (
    <h1
      ref={titleRef}
      className="hero__title"
      aria-label={`${partOne} ${highlight} ${partTwo}`}
    >
      {lines.map((line) => {
        const start = cursor;
        cursor += line.text.replace(/\s/g, "").length;
        return (
          <span
            key={line.rowClass}
            className={`hero__title-row ${line.rowClass} line-mask`}
            aria-hidden="true"
          >
            <span className="line-inner">
              {renderWords(line, start, (element) => {
                if (element && !pointerChars.current.includes(element)) {
                  pointerChars.current.push(element);
                }
              })}
            </span>
          </span>
        );
      })}
    </h1>
  );
}
