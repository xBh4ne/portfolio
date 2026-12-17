"use client";

import { useEffect, useRef } from "react";
import { useMotionPreference } from "@/lib/motion-preference";

type Dot = {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  radius: number;
  alpha: number;
  influence: number;
  scatterX: number;
  scatterY: number;
};

type Pointer = {
  x: number;
  y: number;
};

const INFLUENCE_RADIUS = 150;
const MAX_DISPLACEMENT = 20;
const GRAY_RGB = [146, 141, 132] as const;
const GOLD_RGB = [217, 164, 65] as const;

function hash(x: number, y: number) {
  const value = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return value - Math.floor(value);
}

function smoothstep(value: number) {
  const clamped = Math.min(1, Math.max(0, value));
  return clamped * clamped * (3 - 2 * clamped);
}

export default function HeroCanvas() {
  const { enabled } = useMotionPreference();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    let frame = 0;
    let width = 0;
    let height = 0;
    let dots: Dot[] = [];
    let pointer: Pointer | null = null;
    let visible = true;
    let lastTime = 0;

    const draw = () => {
      context.clearRect(0, 0, width, height);

      for (const dot of dots) {
        const influence = dot.influence;
        const r = Math.round(
          GRAY_RGB[0] + (GOLD_RGB[0] - GRAY_RGB[0]) * influence,
        );
        const g = Math.round(
          GRAY_RGB[1] + (GOLD_RGB[1] - GRAY_RGB[1]) * influence,
        );
        const b = Math.round(
          GRAY_RGB[2] + (GOLD_RGB[2] - GRAY_RGB[2]) * influence,
        );
        const alpha = dot.alpha * (1 + influence * 2.35);
        const radius = dot.radius * (1 + influence * 1.15);

        context.globalAlpha = Math.min(0.95, alpha);
        context.fillStyle = `rgb(${r}, ${g}, ${b})`;
        context.beginPath();
        context.arc(dot.x, dot.y, radius, 0, Math.PI * 2);
        context.fill();
      }

      context.globalAlpha = 1;
    };

    const updateDots = (delta: number, time: number) => {
      const ease = 1 - Math.exp(-delta * 9);
      let maxInfluence = 0;

      for (const dot of dots) {
        let targetInfluence = 0;
        let targetX = 0;
        let targetY = 0;

        if (pointer) {
          const dx = dot.baseX - pointer.x;
          const dy = dot.baseY - pointer.y;
          const distance = Math.hypot(dx, dy);

          if (distance < INFLUENCE_RADIUS) {
            const falloff = smoothstep(1 - distance / INFLUENCE_RADIUS);
            targetInfluence = falloff;

            const nx = distance > 0.001 ? dx / distance : 1;
            const ny = distance > 0.001 ? dy / distance : 0;
            const push = falloff * MAX_DISPLACEMENT;
            const spread = push * 0.62 * falloff;

            targetX = nx * push + dot.scatterX * spread;
            targetY = ny * push + dot.scatterY * spread;
          }
        }

        dot.influence += (targetInfluence - dot.influence) * ease;
        if (dot.influence < 0.0005) dot.influence = 0;

        const wobble = Math.sin(time * 2.4 + dot.baseX * 0.03) * 0.6;
        dot.x += (dot.baseX + targetX + wobble * dot.influence - dot.x) * ease;
        dot.y += (dot.baseY + targetY - dot.y) * ease;
        if (Math.abs(dot.x - dot.baseX) < 0.02) dot.x = dot.baseX;
        if (Math.abs(dot.y - dot.baseY) < 0.02) dot.y = dot.baseY;

        if (dot.influence > maxInfluence) maxInfluence = dot.influence;
      }

      return maxInfluence;
    };

    const loop = (now: number) => {
      const delta = lastTime
        ? Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000))
        : 0.016;
      lastTime = now;

      const maxInfluence = updateDots(delta, now / 1000);
      draw();

      if (!pointer && maxInfluence <= 0.001) {
        for (const dot of dots) {
          dot.x = dot.baseX;
          dot.y = dot.baseY;
          dot.influence = 0;
        }
        draw();
        frame = 0;
        lastTime = 0;
        return;
      }

      frame = requestAnimationFrame(loop);
    };

    const start = () => {
      if (frame || !enabled || !visible || document.hidden) return;
      lastTime = 0;
      frame = requestAnimationFrame(loop);
    };

    const stop = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
    };

    const buildDots = () => {
      const compact = width < 768;
      const spacing = compact ? 44 : width < 1100 ? 54 : 60;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const nextDots: Dot[] = [];

      for (let row = 0; row < rows; row += 1) {
        for (let col = 0; col < cols; col += 1) {
          const h1 = hash(col, row);
          const h2 = hash(col + 17.3, row + 5.1);
          const h3 = hash(col + 3.7, row + 29.4);

          if (h3 < (compact ? 0.3 : 0.2)) continue;

          const jitterX = (h1 - 0.5) * spacing * 0.62;
          const jitterY = (h2 - 0.5) * spacing * 0.62;
          const baseX = col * spacing + jitterX;
          const baseY = row * spacing + jitterY;
          if (
            baseX < -spacing * 0.5 ||
            baseX > width + spacing * 0.5 ||
            baseY < -spacing * 0.5 ||
            baseY > height + spacing * 0.5
          ) {
            continue;
          }

          const scaleSeed = hash(col + 9.2, row + 13.7);
          const radius =
            (compact ? 0.85 : 0.95) + scaleSeed * (compact ? 0.55 : 0.7);

          nextDots.push({
            baseX,
            baseY,
            x: baseX,
            y: baseY,
            radius,
            alpha: 0.16 + h3 * 0.16,
            influence: 0,
            scatterX: Math.cos(h2 * Math.PI * 2) * 0.9,
            scatterY: Math.sin(h1 * Math.PI * 2) * 0.9,
          });
        }
      }

      dots = nextDots;
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      const dpr = Math.min(
        window.devicePixelRatio || 1,
        width < 768 ? 1.25 : 1.5,
      );
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildDots();
    };

    const updatePointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 1 || rect.height < 1) return;
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      if (x < -40 || y < -40 || x > rect.width + 40 || y > rect.height + 40) {
        pointer = null;
        return;
      }
      pointer = { x, y };
      start();
    };

    const clearPointer = () => {
      pointer = null;
      if (enabled) start();
    };

    const onLeave = () => {
      if (!pointer) return;
      clearPointer();
    };

    const onScroll = () => {
      if (!pointer) return;
      clearPointer();
    };

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
      if (document.hidden) {
        clearPointer();
        draw();
      }
    };

    resize();
    draw();

    if (enabled) {
      window.addEventListener("pointermove", updatePointer, { passive: true });
      window.addEventListener("pointerleave", onLeave, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave, {
        passive: true,
      });
      window.addEventListener("blur", onLeave);
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (!enabled) draw();
    });
    if (canvas.parentElement) resizeObserver.observe(canvas.parentElement);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible) start();
        else stop();
      },
      { threshold: 0.02 },
    );
    intersectionObserver.observe(canvas);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", updatePointer);
      window.removeEventListener("pointerleave", onLeave);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, [enabled]);

  return (
    <div className="hero__canvas" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
