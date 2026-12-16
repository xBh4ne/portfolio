"use client";

import { m, useMotionValue, useSpring, useTransform } from "motion/react";
import { useEffect } from "react";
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

const PIXELS: Array<{
  className: string;
  style?: React.CSSProperties;
}> = [
  { className: "px px--ivory px--1" },
  { className: "px px--gold px--2" },
  { className: "px px--muted px--3" },
  { className: "px px--ivory px--4" },
  { className: "px px--muted px--5" },
  { className: "px px--ivory px--6" },
  { className: "px px--gold px--7" },
  { className: "px px--muted px--8" },
  { className: "px px--ivory px--9" },
  { className: "px px--muted px--10" },
  { className: "px px--ivory px--11" },
  { className: "px px--gold px--12" },
  { className: "px px--muted px--13" },
  { className: "px px--ivory px--14" },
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
      <path
        d="M50 8V52M50 52 50 96"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeDasharray="2 4"
        opacity="0.45"
      />
      <rect x="47.5" y="48.5" width="5" height="5" fill="currentColor" />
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
          <stop offset="0" stopColor="#f6d07b" />
          <stop offset="0.55" stopColor="#e8b24c" />
          <stop offset="1" stopColor="#a9711d" />
        </linearGradient>
        <linearGradient id="gemShade" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.24" />
          <stop offset="0.4" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.34" />
        </linearGradient>
        <linearGradient id="gemEdge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fffdf7" />
          <stop offset="0.5" stopColor="#f4f0e8" stopOpacity="0.7" />
          <stop offset="1" stopColor="#f4f0e8" stopOpacity="0.18" />
        </linearGradient>
      </defs>

      <g
        stroke="#0a0a0b"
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
      <path
        d="M173.4 118.2 200 200M127.2 147.1 200 200"
        stroke="#ffffff"
        strokeOpacity="0.32"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <circle cx="200" cy="200" r="3.2" fill="#fffdf7" fillOpacity="0.85" />
    </svg>
  );
}

export default function PrismScene({ className = "" }: { className?: string }) {
  const { enabled } = useMotionPreference();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, {
    stiffness: 54,
    damping: 18,
    mass: 0.8,
  });
  const smoothY = useSpring(pointerY, {
    stiffness: 54,
    damping: 18,
    mass: 0.8,
  });

  const backX = useTransform(smoothX, [-1, 1], [16, -16]);
  const backY = useTransform(smoothY, [-1, 1], [12, -12]);
  const gemX = useTransform(smoothX, [-1, 1], [-11, 11]);
  const gemY = useTransform(smoothY, [-1, 1], [-9, 9]);
  const frontX = useTransform(smoothX, [-1, 1], [26, -26]);
  const frontY = useTransform(smoothY, [-1, 1], [18, -18]);

  useEffect(() => {
    if (!enabled) {
      pointerX.set(0);
      pointerY.set(0);
      return;
    }
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointerX.set((event.clientX / window.innerWidth) * 2 - 1);
      pointerY.set((event.clientY / window.innerHeight) * 2 - 1);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [enabled, pointerX, pointerY]);

  return (
    <div
      className={`prism-scene ${className}`}
      aria-hidden="true"
      data-motion-scene
    >
      <div className="prism-orbit prism-orbit--one" />
      <div className="prism-orbit prism-orbit--two" />
      <div className="prism-orbit prism-orbit--three" />

      <m.div
        className="prism-layer prism-layer--back"
        style={{ x: backX, y: backY }}
      >
        <WireCube className="cube cube--a" />
        <WireCube className="cube cube--b" />
        <WireCube className="cube cube--c" />
        <WireCube className="cube cube--d" />
        <span className="cube-core cube-core--a" />
        <span className="cube-core cube-core--b" />
      </m.div>

      <m.div
        className="prism-layer prism-layer--gem"
        style={{ x: gemX, y: gemY }}
      >
        <div className="gem-wrap">
          <Gem />
          <span className="gem-gloss" />
        </div>
      </m.div>

      <m.div
        className="prism-layer prism-layer--front"
        style={{ x: frontX, y: frontY }}
      >
        {PIXELS.map((pixel) => (
          <span key={pixel.className} className={pixel.className} />
        ))}
        <div className="pixel-cluster">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
      </m.div>

      <span className="prism-cross prism-cross--a">+</span>
      <span className="prism-cross prism-cross--b">+</span>
    </div>
  );
}
