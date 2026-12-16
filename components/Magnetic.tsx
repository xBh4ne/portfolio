"use client";

import { useEffect, useRef } from "react";
import { useMotionPreference } from "@/lib/motion-preference";

export default function Magnetic({
  children,
  strength = 7,
  className = "",
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const { enabled } = useMotionPreference();
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!enabled && ref.current) ref.current.style.transform = "";
  }, [enabled]);

  const handleMove = (event: React.PointerEvent<HTMLSpanElement>) => {
    if (!enabled || event.pointerType !== "mouse") return;
    const element = ref.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    const relativeX =
      (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relativeY =
      (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    const x = Math.max(-1, Math.min(1, relativeX)) * strength;
    const y = Math.max(-1, Math.min(1, relativeY)) * strength;
    element.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
  };

  const reset = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: presentational wrapper that adds a pointer-follow effect to its interactive child
    <span
      ref={ref}
      className={`magnetic ${className}`}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      onPointerCancel={reset}
      onBlur={reset}
    >
      {children}
    </span>
  );
}
