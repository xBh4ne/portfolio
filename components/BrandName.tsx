"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import { useMotionPreference } from "@/lib/motion-preference";

const IDLE_DELAY = 4200;
const REPEAT_DELAY = 6800;
const WAVE_MS = 1250;

const ACTIVITY_EVENTS = [
  "pointerdown",
  "pointermove",
  "keydown",
  "wheel",
  "touchstart",
  "scroll",
] as const;

export default function BrandName({
  text,
  idle = false,
}: {
  text: string;
  idle?: boolean;
}) {
  const { enabled } = useMotionPreference();
  const ref = useRef<HTMLSpanElement>(null);
  const [waving, setWaving] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!idle) return;
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        setVisible(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.1 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [idle]);

  useEffect(() => {
    if (!idle || !enabled || !visible) {
      setWaving(false);
      return;
    }

    let idleTimer = 0;
    let waveTimer = 0;
    let frame = 0;

    const clearTimers = () => {
      window.clearTimeout(idleTimer);
      window.clearTimeout(waveTimer);
      window.cancelAnimationFrame(frame);
      idleTimer = 0;
      waveTimer = 0;
      frame = 0;
    };

    const finishWave = () => {
      waveTimer = 0;
      setWaving(false);
      idleTimer = window.setTimeout(startWave, REPEAT_DELAY);
    };

    const startWave = () => {
      idleTimer = 0;
      if (document.hidden) {
        idleTimer = window.setTimeout(startWave, 1200);
        return;
      }
      setWaving(false);
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        setWaving(true);
        waveTimer = window.setTimeout(finishWave, WAVE_MS);
      });
    };

    const scheduleIdle = () => {
      if (waveTimer) return;
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(startWave, IDLE_DELAY);
    };

    const onActivity = () => {
      if (document.hidden) return;
      scheduleIdle();
    };

    for (const event of ACTIVITY_EVENTS) {
      window.addEventListener(event, onActivity, { passive: true });
    }
    scheduleIdle();

    return () => {
      clearTimers();
      for (const event of ACTIVITY_EVENTS) {
        window.removeEventListener(event, onActivity);
      }
      setWaving(false);
    };
  }, [enabled, idle, visible]);

  const words = text.split(" ");
  let letterIndex = 0;

  return (
    <span ref={ref} className={`brand__name${waving ? " is-waving" : ""}`}>
      <span className="sr-only">{text}</span>
      {words.map((word) => {
        const wordStart = letterIndex;
        return (
          <span
            className="brand__word"
            aria-hidden="true"
            key={`${word}-${wordStart}`}
          >
            {Array.from(word).map((char) => {
              const index = letterIndex;
              letterIndex += 1;
              return (
                <span
                  className="brand__letter"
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
    </span>
  );
}
