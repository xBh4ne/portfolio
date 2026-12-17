"use client";

import { useEffect, useRef } from "react";
import { useMotionPreference } from "@/lib/motion-preference";

const COLORS = ["#a78bfa", "#f2eee6", "#a8a399", "#a78bfa"];

export default function PixelBurst() {
  const { enabled } = useMotionPreference();
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer || !enabled) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const trigger = target.closest("a, button");
      if (!trigger) return;
      if (
        trigger.hasAttribute("disabled") ||
        trigger.getAttribute("aria-disabled") === "true"
      ) {
        return;
      }

      const count = 10;
      for (let index = 0; index < count; index += 1) {
        const square = document.createElement("span");
        const size = 3 + Math.random() * 4;
        square.className = "pixel-burst";
        square.style.left = `${event.clientX}px`;
        square.style.top = `${event.clientY}px`;
        square.style.width = `${size}px`;
        square.style.height = `${size}px`;
        square.style.background = COLORS[index % COLORS.length];
        layer.appendChild(square);

        const angle = (Math.PI * 2 * index) / count + Math.random() * 0.5;
        const distance = 26 + Math.random() * 44;
        const dx = Math.cos(angle) * distance;
        const dy = Math.sin(angle) * distance - 8;
        const rotation = (Math.random() - 0.5) * 180;

        const animation = square.animate(
          [
            {
              transform: "translate(-50%, -50%) scale(1) rotate(0deg)",
              opacity: 1,
            },
            {
              transform: `translate(calc(-50% + ${dx.toFixed(1)}px), calc(-50% + ${dy.toFixed(1)}px)) scale(0.45) rotate(${rotation.toFixed(0)}deg)`,
              opacity: 0,
            },
          ],
          {
            duration: 480 + Math.random() * 320,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
            fill: "forwards",
          },
        );

        animation.onfinish = () => square.remove();
        animation.oncancel = () => square.remove();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown, {
      passive: true,
    });
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      layer.replaceChildren();
    };
  }, [enabled]);

  return (
    <div ref={layerRef} className="pixel-burst-layer" aria-hidden="true" />
  );
}
