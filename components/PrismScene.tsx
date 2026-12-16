"use client";

import { useEffect, useRef } from "react";
import { useMotionPreference } from "@/lib/motion-preference";

const GEM_FACETS = [
  "200,52 281.1,88.4 227.2,116.3|#908d87",
  "200,52 227.2,116.3 173.4,118.2|#b3b0a9",
  "200,200 173.4,118.2 227.2,116.3|#d2cec6",
  "281.1,88.4 338.9,154.9 274.4,145.9|#2f2f31",
  "281.1,88.4 274.4,145.9 227.2,116.3|#b3b0a9",
  "200,200 227.2,116.3 274.4,145.9|#908d87",
  "338.9,154.9 329.3,242 284,200|#1c1c1e",
  "338.9,154.9 284,200 274.4,145.9|#2f2f31",
  "200,200 274.4,145.9 284,200|#6e6c68",
  "329.3,242 288.2,321.4 272.8,252.9|#121213",
  "329.3,242 272.8,252.9 284,200|#1c1c1e",
  "200,200 284,200 272.8,252.9|#4b4a48",
  "288.2,321.4 200,340 226.6,281.8|#121213",
  "288.2,321.4 226.6,281.8 272.8,252.9|#1c1c1e",
  "200,200 272.8,252.9 226.6,281.8|#4b4a48",
  "200,340 114.2,318.1 171,289.4|#2f2f31",
  "200,340 171,289.4 226.6,281.8|#2f2f31",
  "200,200 226.6,281.8 171,289.4|#6e6c68",
  "114.2,318.1 72.6,241.4 132,249.4|#6e6c68",
  "114.2,318.1 132,249.4 171,289.4|#4b4a48",
  "200,200 171,289.4 132,249.4|#6e6c68",
  "72.6,241.4 63,155.5 112,200|#908d87",
  "72.6,241.4 112,200 132,249.4|#908d87",
  "200,200 132,249.4 112,200|url(#gemGold)",
  "63,155.5 118.9,88.4 127.2,147.1|#6e6c68",
  "63,155.5 127.2,147.1 112,200|#b3b0a9",
  "200,200 112,200 127.2,147.1|#b3b0a9",
  "118.9,88.4 200,52 173.4,118.2|#b3b0a9",
  "118.9,88.4 173.4,118.2 127.2,147.1|#ede9e1",
  "200,200 127.2,147.1 173.4,118.2|#d2cec6",
];

const OUTER_POINTS =
  "200,52 281.1,88.4 338.9,154.9 329.3,242 288.2,321.4 200,340 114.2,318.1 72.6,241.4 63,155.5 118.9,88.4";

const PIXELS = [
  "px px--ivory px--1",
  "px px--gold px--2",
  "px px--muted px--3",
  "px px--ivory px--4",
  "px px--muted px--5",
  "px px--ivory px--6",
  "px px--gold px--7",
  "px px--muted px--8",
];

function WireCube({ className }: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`wire-cube ${className}`}
      viewBox="0 0 100 104"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M50 8 90 30 90 74 50 96 10 74 10 30 50 8ZM50 52 90 30M50 52 10 30M50 52V96"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Gem() {
  return (
    <svg
      className="gem"
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="gemGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f0c66f" />
          <stop offset="0.55" stopColor="#d9a441" />
          <stop offset="1" stopColor="#9c6c1f" />
        </linearGradient>
        <linearGradient id="gemShade" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.2" />
          <stop offset="0.4" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.3" />
        </linearGradient>
        <linearGradient id="gemEdge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fffdf7" />
          <stop offset="0.5" stopColor="#f4f0e8" stopOpacity="0.7" />
          <stop offset="1" stopColor="#f4f0e8" stopOpacity="0.18" />
        </linearGradient>
        <linearGradient id="gemSheen" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.34" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <clipPath id="gemClip">
          <polygon points={OUTER_POINTS} />
        </clipPath>
      </defs>

      <g
        stroke="#0b0b0c"
        strokeOpacity="0.6"
        strokeWidth="1"
        strokeLinejoin="round"
      >
        {GEM_FACETS.map((facet) => {
          const [points, fill] = facet.split("|");
          return <polygon key={facet} points={points} fill={fill} />;
        })}
      </g>

      <polygon points={OUTER_POINTS} fill="url(#gemShade)" />
      <polygon
        points={OUTER_POINTS}
        fill="none"
        stroke="url(#gemEdge)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M200 52 173.4 118.2 127.2 147.1M63 155.5 118.9 88.4 200 52M200 52 281.1 88.4"
        stroke="#ffffff"
        strokeOpacity="0.55"
        strokeWidth="1.15"
        strokeLinecap="round"
      />

      <g clipPath="url(#gemClip)">
        <g transform="skewX(-20)">
          <rect
            className="gem-sweep"
            x="140"
            y="-20"
            width="72"
            height="440"
            fill="url(#gemSheen)"
          />
        </g>
      </g>
    </svg>
  );
}

export default function PrismScene({ className = "" }: { className?: string }) {
  const { enabled } = useMotionPreference();
  const sceneRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLDivElement>(null);
  const gemRef = useRef<HTMLDivElement>(null);
  const frontRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layers = [
      { element: backRef.current, depth: -14 },
      { element: gemRef.current, depth: 10 },
      { element: frontRef.current, depth: 22 },
    ].filter(
      (layer): layer is { element: HTMLDivElement; depth: number } =>
        layer.element !== null,
    );

    if (!enabled) {
      for (const layer of layers) layer.element.style.transform = "";
      return;
    }

    let frame = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const render = () => {
      currentX += (targetX - currentX) * 0.09;
      currentY += (targetY - currentY) * 0.09;
      for (const layer of layers) {
        layer.element.style.transform = `translate3d(${(currentX * layer.depth).toFixed(2)}px, ${(currentY * layer.depth).toFixed(2)}px, 0)`;
      }
      if (
        Math.abs(targetX - currentX) > 0.002 ||
        Math.abs(targetY - currentY) > 0.002
      ) {
        frame = requestAnimationFrame(render);
      } else {
        frame = 0;
      }
    };

    const schedule = () => {
      if (frame === 0) frame = requestAnimationFrame(render);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      targetX = (event.clientX / window.innerWidth) * 2 - 1;
      targetY = (event.clientY / window.innerHeight) * 2 - 1;
      schedule();
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
      schedule();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      for (const layer of layers) layer.element.style.transform = "";
    };
  }, [enabled]);

  return (
    <div
      ref={sceneRef}
      className={`prism-scene ${className}`}
      aria-hidden="true"
    >
      <div className="prism-orbit">
        <span className="prism-satellite" />
      </div>

      <div ref={backRef} className="prism-layer prism-layer--back">
        <WireCube className="cube cube--a" />
        <WireCube className="cube cube--b" />
        <WireCube className="cube cube--c" />
      </div>

      <div ref={gemRef} className="prism-layer prism-layer--gem">
        <div className="gem-wrap">
          <Gem />
        </div>
      </div>

      <div ref={frontRef} className="prism-layer prism-layer--front">
        {PIXELS.map((pixel) => (
          <span key={pixel} className={pixel} />
        ))}
      </div>
    </div>
  );
}
