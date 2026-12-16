"use client";

import { useEffect, useRef } from "react";
import { useMotionPreference } from "@/lib/motion-preference";

type Vec3 = [number, number, number];

type Face = {
  a: Vec3;
  b: Vec3;
  c: Vec3;
  accent: boolean;
};

type ProjectedPoint = {
  x: number;
  y: number;
  z: number;
  scale: number;
};

const PALETTE = [
  "#242322",
  "#32312f",
  "#464441",
  "#5d5a55",
  "#76726b",
  "#928d83",
  "#b1aba0",
  "#d1cabf",
  "#f0ebe1",
];

const GOLD_PALETTE = ["#8f621d", "#b27e2a", "#d09a3a", "#e3b458", "#f1cc7f"];

const LIGHT = normalize([-0.48, -0.6, 0.64]);

function normalize(v: Vec3): Vec3 {
  const length = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / length, v[1] / length, v[2] / length];
}

function buildSphere(frequency: number, accentFaceIndex: number): Face[] {
  const t = (1 + Math.sqrt(5)) / 2;
  const baseVertices: Vec3[] = [
    [-1, t, 0],
    [1, t, 0],
    [-1, -t, 0],
    [1, -t, 0],
    [0, -1, t],
    [0, 1, t],
    [0, -1, -t],
    [0, 1, -t],
    [t, 0, -1],
    [t, 0, 1],
    [-t, 0, -1],
    [-t, 0, 1],
  ].map((vertex) => normalize(vertex as Vec3));

  const baseFaces: Array<[number, number, number]> = [
    [0, 11, 5],
    [0, 5, 1],
    [0, 1, 7],
    [0, 7, 10],
    [0, 10, 11],
    [1, 5, 9],
    [5, 11, 4],
    [11, 10, 2],
    [10, 7, 6],
    [7, 1, 8],
    [3, 9, 4],
    [3, 4, 2],
    [3, 2, 6],
    [3, 6, 8],
    [3, 8, 9],
    [4, 9, 5],
    [2, 4, 11],
    [6, 2, 10],
    [8, 6, 7],
    [9, 8, 1],
  ];

  const faces: Face[] = [];

  baseFaces.forEach(([ia, ib, ic], baseIndex) => {
    const A = baseVertices[ia];
    const B = baseVertices[ib];
    const C = baseVertices[ic];
    const accent = baseIndex === accentFaceIndex;

    const point = (a: number, b: number, c: number): Vec3 => {
      return normalize([
        (A[0] * a + B[0] * b + C[0] * c) / frequency,
        (A[1] * a + B[1] * b + C[1] * c) / frequency,
        (A[2] * a + B[2] * b + C[2] * c) / frequency,
      ]);
    };

    for (let i = 0; i < frequency; i += 1) {
      for (let j = 0; j < frequency - i; j += 1) {
        const k = frequency - i - j;
        const p0 = point(i, j, k);
        const p1 = point(i + 1, j, k - 1);
        const p2 = point(i, j + 1, k - 1);
        faces.push({ a: p0, b: p1, c: p2, accent });

        if (i + j < frequency - 1) {
          const p3 = point(i + 1, j + 1, k - 2);
          faces.push({ a: p1, b: p3, c: p2, accent });
        }
      }
    }
  });

  return faces;
}

const SPHERE_FACES = buildSphere(3, 2);
const FALLBACK_FACES = buildSphere(2, 2);

function rotateX(v: Vec3, angle: number): Vec3 {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return [v[0], v[1] * c - v[2] * s, v[1] * s + v[2] * c];
}

function rotateY(v: Vec3, angle: number): Vec3 {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return [v[0] * c + v[2] * s, v[1], -v[0] * s + v[2] * c];
}

function rotateZ(v: Vec3, angle: number): Vec3 {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return [v[0] * c - v[1] * s, v[0] * s + v[1] * c, v[2]];
}

function transformVertex(
  vertex: Vec3,
  spin: number,
  pitch: number,
  yaw: number,
): Vec3 {
  return rotateY(rotateX(rotateY(vertex, spin), pitch), yaw);
}

function projectPoint(
  v: Vec3,
  centerX: number,
  centerY: number,
  radius: number,
): ProjectedPoint {
  const perspective = 3.6 / (3.6 - v[2]);
  return {
    x: centerX + v[0] * radius * perspective,
    y: centerY + v[1] * radius * perspective,
    z: v[2],
    scale: perspective,
  };
}

function faceNormal(a: Vec3, b: Vec3, c: Vec3): Vec3 {
  const ux = b[0] - a[0];
  const uy = b[1] - a[1];
  const uz = b[2] - a[2];
  const vx = c[0] - a[0];
  const vy = c[1] - a[1];
  const vz = c[2] - a[2];
  const nx = uy * vz - uz * vy;
  const ny = uz * vx - ux * vz;
  const nz = ux * vy - uy * vx;
  return normalize([nx, ny, nz]);
}

function shadeIndex(
  normal: Vec3,
  paletteSize: number,
  accent: boolean,
): number {
  const brightness = Math.max(
    0,
    normal[0] * LIGHT[0] + normal[1] * LIGHT[1] + normal[2] * LIGHT[2],
  );
  const rim = (1 - Math.max(0, normal[2])) ** 2.2 * 0.2;
  const shade = Math.max(0, Math.min(1, 0.12 + brightness ** 0.9 * 0.92 + rim));
  const index = Math.round(shade * (paletteSize - 1));
  return accent ? Math.max(1, index) : index;
}

type RingConfig = {
  tiltX: number;
  tiltZ: number;
  radius: number;
  alpha: number;
  lineWidth: number;
  phaseOffset: number;
  speed: number;
  satelliteColor: string;
  satelliteSize: number;
};

const RINGS: RingConfig[] = [
  {
    tiltX: 1.12,
    tiltZ: -0.42,
    radius: 1.56,
    alpha: 0.5,
    lineWidth: 1.1,
    phaseOffset: 0.4,
    speed: 0.55,
    satelliteColor: "#d9a441",
    satelliteSize: 10,
  },
  {
    tiltX: 1.42,
    tiltZ: 0.62,
    radius: 1.32,
    alpha: 0.28,
    lineWidth: 1,
    phaseOffset: 2.1,
    speed: -0.36,
    satelliteColor: "#f2eee6",
    satelliteSize: 6,
  },
];

function ringPoint(
  angle: number,
  ring: RingConfig,
  pitch: number,
  yaw: number,
): Vec3 {
  const local: Vec3 = [
    Math.cos(angle) * ring.radius,
    0,
    Math.sin(angle) * ring.radius,
  ];
  const tilted = rotateZ(rotateX(local, ring.tiltX), ring.tiltZ);
  return rotateY(rotateX(tilted, pitch), yaw);
}

function buildFallback() {
  const width = 520;
  const height = 560;
  const centerX = width / 2;
  const centerY = height / 2;
  const radius = Math.min(width, height) * 0.31;
  const spin = 0.62;
  const pitch = -0.28;
  const yaw = 0.18;

  const faces: Array<{ points: string; fill: string }> = [];

  for (const face of FALLBACK_FACES) {
    const a = transformVertex(face.a, spin, pitch, yaw);
    const b = transformVertex(face.b, spin, pitch, yaw);
    const c = transformVertex(face.c, spin, pitch, yaw);
    let normal = faceNormal(a, b, c);
    const centroid: Vec3 = [
      (a[0] + b[0] + c[0]) / 3,
      (a[1] + b[1] + c[1]) / 3,
      (a[2] + b[2] + c[2]) / 3,
    ];
    if (
      normal[0] * centroid[0] +
        normal[1] * centroid[1] +
        normal[2] * centroid[2] <
      0
    ) {
      normal = [-normal[0], -normal[1], -normal[2]];
    }
    if (normal[2] <= 0) continue;
    const pa = projectPoint(a, centerX, centerY, radius);
    const pb = projectPoint(b, centerX, centerY, radius);
    const pc = projectPoint(c, centerX, centerY, radius);
    const palette = face.accent ? GOLD_PALETTE : PALETTE;
    const fill = palette[shadeIndex(normal, palette.length, face.accent)];
    faces.push({
      points: `${pa.x.toFixed(1)},${pa.y.toFixed(1)} ${pb.x.toFixed(1)},${pb.y.toFixed(1)} ${pc.x.toFixed(1)},${pc.y.toFixed(1)}`,
      fill,
    });
  }

  const ringPolylines = RINGS.map((ring) => {
    const points: string[] = [];
    for (let i = 0; i <= 96; i += 1) {
      const angle = (i / 96) * Math.PI * 2;
      const p = projectPoint(
        ringPoint(angle, ring, pitch, yaw),
        centerX,
        centerY,
        radius,
      );
      points.push(`${p.x.toFixed(1)},${p.y.toFixed(1)}`);
    }
    return points.join(" ");
  });

  const rings = RINGS.map((ring) => {
    const angle = ring.phaseOffset + 0.8;
    const world = ringPoint(angle, ring, pitch, yaw);
    const projected = projectPoint(world, centerX, centerY, radius);
    return {
      x: Number(projected.x.toFixed(1)),
      y: Number(projected.y.toFixed(1)),
      size: Number((ring.satelliteSize * projected.scale).toFixed(1)),
      fill: ring.satelliteColor,
    };
  });

  return { width, height, faces, ringPolylines, rings };
}

const FALLBACK = buildFallback();

const DEBRIS = [
  "orb-pixel orb-pixel--1",
  "orb-pixel orb-pixel--2",
  "orb-pixel orb-pixel--3",
  "orb-pixel orb-pixel--4",
  "orb-pixel orb-pixel--5",
  "orb-pixel orb-pixel--6",
];

export default function HeroOrb({ className = "" }: { className?: string }) {
  const { enabled } = useMotionPreference();
  const sceneRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    const canvas = canvasRef.current;
    if (!scene || !canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    let lastTime = 0;

    const state = {
      spin: 0.62,
      pitch: -0.28,
      yaw: 0.18,
      spinVelocity: 0,
      yawOffset: 0,
      pitchOffset: 0,
      yawDrag: 0,
      pitchDrag: 0,
      yawDragVelocity: 0,
      pitchDragVelocity: 0,
      pointerYaw: 0,
      pointerPitch: 0,
      pointerTargetYaw: 0,
      pointerTargetPitch: 0,
      orbitTime: 0,
      dragging: false,
      lastX: 0,
      lastY: 0,
    };

    const drawFrame = () => {
      const centerX = width / 2;
      const centerY = height / 2;
      const radius = Math.min(width, height) * 0.31;
      const pitch = state.pitch + state.pitchOffset + state.pitchDrag;
      const yaw = state.yaw + state.yawOffset + state.yawDrag;

      context.clearRect(0, 0, width, height);

      const drawRings = (layer: "back" | "front") => {
        for (const ring of RINGS) {
          const segments = 96;
          let previous: ProjectedPoint | null = null;
          let previousInside = false;

          for (let i = 0; i <= segments; i += 1) {
            const angle = (i / segments) * Math.PI * 2;
            const projected = projectPoint(
              ringPoint(angle, ring, pitch, yaw),
              centerX,
              centerY,
              radius,
            );
            const inside =
              layer === "front" ? projected.z >= 0 : projected.z < 0;
            if (previous && previousInside && inside) {
              const depthAlpha =
                layer === "front"
                  ? ring.alpha * (0.7 + 0.3 * projected.z)
                  : ring.alpha * 0.42;
              context.globalAlpha = depthAlpha;
              context.strokeStyle = "#f2eee6";
              context.lineWidth = ring.lineWidth;
              context.beginPath();
              context.moveTo(previous.x, previous.y);
              context.lineTo(projected.x, projected.y);
              context.stroke();
            }
            previous = projected;
            previousInside = inside;
          }

          const satelliteAngle =
            ring.phaseOffset + state.orbitTime * ring.speed;
          const satelliteWorld = ringPoint(satelliteAngle, ring, pitch, yaw);
          const satellite = projectPoint(
            satelliteWorld,
            centerX,
            centerY,
            radius,
          );
          const satelliteFront = satellite.z >= 0;
          if (
            (layer === "front" && satelliteFront) ||
            (layer === "back" && !satelliteFront)
          ) {
            const size = ring.satelliteSize * (radius / 146) * satellite.scale;
            context.save();
            context.globalAlpha = layer === "front" ? 1 : 0.35;
            context.translate(satellite.x, satellite.y);
            context.rotate(satelliteAngle * 0.8);
            context.fillStyle = ring.satelliteColor;
            context.fillRect(-size / 2, -size / 2, size, size);
            context.restore();
          }
        }
        context.globalAlpha = 1;
      };

      drawRings("back");

      const projectedFaces: Array<{
        points: ProjectedPoint[];
        depth: number;
        fill: string;
      }> = [];

      for (const face of SPHERE_FACES) {
        const a = transformVertex(face.a, state.spin, pitch, yaw);
        const b = transformVertex(face.b, state.spin, pitch, yaw);
        const c = transformVertex(face.c, state.spin, pitch, yaw);
        let normal = faceNormal(a, b, c);
        const centroidX = (a[0] + b[0] + c[0]) / 3;
        const centroidY = (a[1] + b[1] + c[1]) / 3;
        const centroidZ = (a[2] + b[2] + c[2]) / 3;
        if (
          normal[0] * centroidX +
            normal[1] * centroidY +
            normal[2] * centroidZ <
          0
        ) {
          normal = [-normal[0], -normal[1], -normal[2]];
        }
        if (normal[2] <= 0) continue;

        const pa = projectPoint(a, centerX, centerY, radius);
        const pb = projectPoint(b, centerX, centerY, radius);
        const pc = projectPoint(c, centerX, centerY, radius);
        const palette = face.accent ? GOLD_PALETTE : PALETTE;
        projectedFaces.push({
          points: [pa, pb, pc],
          depth: (pa.z + pb.z + pc.z) / 3 + centroidZ * 0.35,
          fill: palette[shadeIndex(normal, palette.length, face.accent)],
        });
      }

      projectedFaces.sort((first, second) => first.depth - second.depth);

      context.lineJoin = "round";
      context.lineWidth = Math.max(0.7, radius / 210);
      context.strokeStyle = "rgba(11, 11, 12, 0.55)";

      for (const face of projectedFaces) {
        context.beginPath();
        context.moveTo(face.points[0].x, face.points[0].y);
        context.lineTo(face.points[1].x, face.points[1].y);
        context.lineTo(face.points[2].x, face.points[2].y);
        context.closePath();
        context.fillStyle = face.fill;
        context.fill();
        context.stroke();
      }

      drawRings("front");
    };

    const resize = () => {
      const bounds = scene.getBoundingClientRect();
      width = Math.max(1, bounds.width);
      height = Math.max(1, bounds.height);
      const dpr = Math.min(window.devicePixelRatio || 1, width < 520 ? 1.5 : 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawFrame();
    };

    const tick = (now: number) => {
      frame = 0;
      if (!enabled || !visible) return;
      const delta = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0.016;
      lastTime = now;

      state.spin += delta * 0.24;
      state.orbitTime += delta;

      const decay = 0.94 ** (delta * 60);
      state.yawDragVelocity *= decay;
      state.pitchDragVelocity *= decay;

      if (!state.dragging) {
        state.yawDrag += state.yawDragVelocity * delta * 60;
        state.pitchDrag += state.pitchDragVelocity * delta * 60;
        state.pitchDrag = Math.max(-0.85, Math.min(0.85, state.pitchDrag));
      }

      const ease = 1 - 0.0018 ** delta;
      state.pointerYaw += (state.pointerTargetYaw - state.pointerYaw) * ease;
      state.pointerPitch +=
        (state.pointerTargetPitch - state.pointerPitch) * ease;
      state.yawOffset += (state.pointerYaw * 0.42 - state.yawOffset) * ease;
      state.pitchOffset +=
        (state.pointerPitch * 0.24 - state.pitchOffset) * ease;

      drawFrame();
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (frame || !enabled || !visible || document.hidden) return;
      lastTime = 0;
      frame = requestAnimationFrame(tick);
    };

    const stop = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const bounds = scene.getBoundingClientRect();
      const relativeX =
        (event.clientX - (bounds.left + bounds.width / 2)) / (bounds.width / 2);
      const relativeY =
        (event.clientY - (bounds.top + bounds.height / 2)) /
        (bounds.height / 2);
      state.pointerTargetYaw = Math.max(-1.4, Math.min(1.4, relativeX));
      state.pointerTargetPitch = Math.max(-1.4, Math.min(1.4, relativeY));
    };

    const onPointerDown = (event: PointerEvent) => {
      if (!enabled || event.button !== 0) return;
      state.dragging = true;
      state.lastX = event.clientX;
      state.lastY = event.clientY;
      state.yawDragVelocity = 0;
      state.pitchDragVelocity = 0;
      scene.classList.add("is-dragging");
    };

    const onDragMove = (event: PointerEvent) => {
      if (!state.dragging) return;
      const deltaX = event.clientX - state.lastX;
      const deltaY = event.clientY - state.lastY;
      state.lastX = event.clientX;
      state.lastY = event.clientY;
      state.yawDrag += deltaX * 0.008;
      state.pitchDrag = Math.max(
        -0.85,
        Math.min(0.85, state.pitchDrag + deltaY * 0.006),
      );
      state.yawDragVelocity = deltaX * 0.11;
      state.pitchDragVelocity = deltaY * 0.08;
    };

    const onPointerUp = () => {
      if (!state.dragging) return;
      state.dragging = false;
      scene.classList.remove("is-dragging");
    };

    resize();
    scene.classList.add("is-ready");

    if (enabled) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      scene.addEventListener("pointerdown", onPointerDown);
      window.addEventListener("pointermove", onDragMove, { passive: true });
      window.addEventListener("pointerup", onPointerUp, { passive: true });
      window.addEventListener("pointercancel", onPointerUp, { passive: true });
      start();
    } else {
      drawFrame();
    }

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (!enabled) drawFrame();
    });
    resizeObserver.observe(scene);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible) start();
        else stop();
      },
      { threshold: 0.02 },
    );
    intersectionObserver.observe(scene);

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointerMove);
      scene.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onDragMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      scene.classList.remove("is-dragging");
    };
  }, [enabled]);

  return (
    <div
      ref={sceneRef}
      className={`orb-scene ${className}`}
      aria-hidden="true"
      data-cursor="hover"
    >
      <svg
        aria-hidden="true"
        focusable="false"
        className="orb-fallback"
        viewBox={`0 0 ${FALLBACK.width} ${FALLBACK.height}`}
        preserveAspectRatio="xMidYMid meet"
        xmlns="http://www.w3.org/2000/svg"
      >
        {FALLBACK.ringPolylines.map((points, index) => (
          <polyline
            key={index === 0 ? "ring-a" : "ring-b"}
            points={points}
            fill="none"
            stroke="#f2eee6"
            strokeOpacity={index === 0 ? 0.34 : 0.2}
            strokeWidth={index === 0 ? 1.1 : 1}
          />
        ))}
        {FALLBACK.faces.map((face) => (
          <polygon
            key={`${face.points}-${face.fill}`}
            points={face.points}
            fill={face.fill}
            stroke="#0b0b0c"
            strokeOpacity="0.55"
            strokeWidth="0.9"
            strokeLinejoin="round"
          />
        ))}
        {FALLBACK.rings.map((ring) => (
          <rect
            key={`${ring.x}-${ring.y}-${ring.fill}`}
            x={ring.x - ring.size / 2}
            y={ring.y - ring.size / 2}
            width={ring.size}
            height={ring.size}
            fill={ring.fill}
          />
        ))}
      </svg>
      <canvas ref={canvasRef} className="orb-canvas" />
      <div className="orb-debris">
        {DEBRIS.map((debris) => (
          <span key={debris} className={debris} />
        ))}
      </div>
    </div>
  );
}
