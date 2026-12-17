"use client";

import { useEffect, useRef } from "react";
import { useMotionPreference } from "@/lib/motion-preference";

export default function CustomCursor() {
  const { enabled } = useMotionPreference();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    if (!enabled) {
      document.documentElement.classList.remove("has-custom-cursor");
      dot.style.opacity = "0";
      ring.style.opacity = "0";
      return;
    }

    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.5;
    let dotX = targetX;
    let dotY = targetY;
    let ringX = targetX;
    let ringY = targetY;
    let frame = 0;
    let shown = false;

    const render = () => {
      dotX += (targetX - dotX) * 0.42;
      dotY += (targetY - dotY) * 0.42;
      ringX += (targetX - ringX) * 0.14;
      ringY += (targetY - ringY) * 0.14;

      dot.style.transform = `translate3d(${dotX.toFixed(2)}px, ${dotY.toFixed(2)}px, 0)`;
      ring.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0)`;

      if (shown) {
        const settled =
          Math.abs(targetX - ringX) < 0.15 &&
          Math.abs(targetY - ringY) < 0.15 &&
          Math.abs(targetX - dotX) < 0.15 &&
          Math.abs(targetY - dotY) < 0.15;
        if (!settled) frame = requestAnimationFrame(render);
        else frame = 0;
      } else {
        frame = 0;
      }
    };

    const schedule = () => {
      if (frame === 0) frame = requestAnimationFrame(render);
    };

    const show = () => {
      if (shown) return;
      shown = true;
      dotX = targetX;
      dotY = targetY;
      ringX = targetX;
      ringY = targetY;
      dot.style.opacity = "1";
      ring.style.opacity = "1";
      schedule();
    };

    const hide = () => {
      shown = false;
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    };

    const updateHover = (target: EventTarget | null) => {
      if (!(target instanceof Element)) {
        ring.classList.remove("is-hover", "is-text");
        dot.classList.remove("is-text");
        return;
      }
      const isText = Boolean(target.closest("input, textarea, select"));
      const isInteractive = Boolean(
        target.closest(
          "a, button, [role='button'], summary, label, [data-cursor='hover']",
        ),
      );
      ring.classList.toggle("is-text", isText);
      ring.classList.toggle("is-hover", !isText && isInteractive);
      dot.classList.toggle("is-text", isText);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      targetX = event.clientX;
      targetY = event.clientY;
      show();
      updateHover(event.target);
      schedule();
    };

    const onOver = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      updateHover(event.target);
    };

    const onDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      ring.classList.add("is-down");
      schedule();
    };

    const onUp = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      ring.classList.remove("is-down");
    };

    const onLeave = () => {
      hide();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    root.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", hide);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      root.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      root.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", hide);
      dot.style.opacity = "0";
      ring.style.opacity = "0";
      ring.classList.remove("is-hover", "is-text", "is-down");
      dot.classList.remove("is-text");
    };
  }, [enabled]);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
    </>
  );
}
