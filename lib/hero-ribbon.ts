export type RibbonPalette = "ivory" | "gold" | "charcoal";

export type Vec3Out = {
  x: number;
  y: number;
  z: number;
};

export type RibbonCube = {
  u: number;
  v: number;
  size: number;
  palette: RibbonPalette;
  phase: number;
  omega: number;
};

export type DustSpec = {
  radius: number;
  angle: number;
  y: number;
  speed: number;
  size: number;
  palette: RibbonPalette;
  phase: number;
  spin: number;
};

export const CAMERA_FOV = 30;
export const CAMERA_BASE_Z = 8.4;
export const RIBBON_HEIGHT = 3.55;
export const RIBBON_HALF_WIDTH = 0.78;
export const RIBBON_CUBE_SIZE = 0.115;
export const RIBBON_ROWS = 30;
export const RIBBON_COLS = 11;

const FALLBACK_ROWS = 16;
const FALLBACK_COLS = 7;
const FALLBACK_CUBE_SIZE = 0.2;
const VIEW_W = 520;
const VIEW_H = 560;

const PALETTE_RGB: Record<RibbonPalette, [number, number, number]> = {
  ivory: [242, 238, 230],
  gold: [217, 164, 65],
  charcoal: [64, 61, 55],
};

function hash(x: number, y: number, seed: number) {
  const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453;
  return n - Math.floor(n);
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function buildRibbonCubes(
  rows = RIBBON_ROWS,
  cols = RIBBON_COLS,
  sparse = true,
): RibbonCube[] {
  const cubes: RibbonCube[] = [];

  for (let row = 0; row < rows; row += 1) {
    const u = rows === 1 ? 0 : row / (rows - 1) - 0.5;

    for (let col = 0; col < cols; col += 1) {
      const v = cols === 1 ? 0 : (col / (cols - 1)) * 2 - 1;
      const h1 = hash(row, col, 1);
      const h2 = hash(row, col, 2);
      const h3 = hash(row, col, 3);

      if (sparse && h1 < 0.055 && Math.abs(v) > 0.55) continue;

      let palette: RibbonPalette = "ivory";
      if (h2 > 0.8) palette = "gold";
      else if (h2 < 0.09) palette = "charcoal";

      cubes.push({
        u,
        v,
        size: 0.82 + h3 * 0.18,
        palette,
        phase: h1 * Math.PI * 2,
        omega: 0.6 + h3 * 0.7,
      });
    }
  }

  return cubes;
}

export function buildDust(count = 78): DustSpec[] {
  const dust: DustSpec[] = [];

  for (let index = 0; index < count; index += 1) {
    const h1 = hash(index, 1, 21);
    const h2 = hash(index, 2, 21);
    const h3 = hash(index, 3, 21);
    const h4 = hash(index, 4, 21);
    const h5 = hash(index, 5, 21);
    const outer = h1 > 0.68;

    let palette: RibbonPalette = "ivory";
    if (h4 > 0.74) palette = "gold";
    else if (h4 < 0.1) palette = "charcoal";

    dust.push({
      radius: outer ? 1.5 + h3 * 0.62 : 1.0 + h3 * 0.48,
      angle: h2 * Math.PI * 2,
      y: (hash(index, 6, 21) - 0.5) * 4.3,
      speed: (0.14 + h5 * 0.3) * (h1 > 0.5 ? 1 : -1),
      size: 0.022 + h5 * 0.042 + (palette === "gold" ? 0.006 : 0),
      palette,
      phase: h4 * Math.PI * 2,
      spin: (h1 - 0.5) * 1.5,
    });
  }

  return dust;
}

export function ribbonSpine(u: number, time: number, out: Vec3Out): Vec3Out {
  const sway = u * Math.PI * 1.9;
  out.x =
    Math.sin(sway + time * 0.24) * 0.36 +
    Math.sin(u * 5.2 - time * 0.16) * 0.07;
  out.y = u * RIBBON_HEIGHT;
  out.z = Math.cos(sway * 1.12 + time * 0.19) * 0.3;
  return out;
}

export function ribbonTwist(u: number, time: number) {
  return u * Math.PI * 3 + time * 0.32;
}

export function ribbonPoint(
  u: number,
  v: number,
  time: number,
  spine: Vec3Out,
  out: Vec3Out,
): Vec3Out {
  const twist = ribbonTwist(u, time);
  const wx = Math.cos(twist);
  const wz = Math.sin(twist);
  const nx = -wz;
  const nz = wx;
  const bow = Math.cos(v * Math.PI * 0.5) * 0.16;
  const ripple = Math.sin(u * 8 + v * 2.2 + time * 1.15) * 0.04;

  out.x = spine.x + wx * v * RIBBON_HALF_WIDTH + nx * (bow + ripple);
  out.y = spine.y + Math.sin(v * 1.8 + u * 4.2 + time * 0.7) * 0.022;
  out.z = spine.z + wz * v * RIBBON_HALF_WIDTH + nz * (bow + ripple);
  return out;
}

export type ProjectedCube = {
  x: number;
  y: number;
  size: number;
  angle: number;
  depth: number;
  fill: string;
};

export type ProjectedDust = {
  x: number;
  y: number;
  size: number;
  fill: string;
  opacity: number;
};

export type FallbackScene = {
  cubes: ProjectedCube[];
  dust: ProjectedDust[];
};

function paletteFill(palette: RibbonPalette, brightness: number) {
  const [r, g, b] = PALETTE_RGB[palette];
  const bg: [number, number, number] = [11, 11, 12];
  const t = clamp(brightness, 0.36, 1.12);
  const mix = (channel: number, base: number) =>
    Math.round(channel * t + base * (1 - Math.min(1, t)));
  return `rgb(${mix(r, bg[0])}, ${mix(g, bg[1])}, ${mix(b, bg[2])})`;
}

export function projectFallbackScene(time = 0.55): FallbackScene {
  const scale =
    VIEW_H / (2 * CAMERA_BASE_Z * Math.tan((CAMERA_FOV * Math.PI) / 360));
  const cubes = buildRibbonCubes(FALLBACK_ROWS, FALLBACK_COLS, false);
  const spine: Vec3Out = { x: 0, y: 0, z: 0 };
  const point: Vec3Out = { x: 0, y: 0, z: 0 };
  const projected: ProjectedCube[] = [];

  cubes.forEach((cube, index) => {
    ribbonSpine(cube.u, time, spine);
    ribbonPoint(cube.u, cube.v, time, spine, point);

    const persp = CAMERA_BASE_Z / (CAMERA_BASE_Z - point.z);
    const depthT = clamp(0.5 + point.z / 1.25, 0, 1);
    const twist = ribbonTwist(cube.u, time);
    const jitter = hash(index, 7, 31) - 0.5;
    const size = FALLBACK_CUBE_SIZE * scale * persp * (0.86 + cube.size * 0.18);

    projected.push({
      x: VIEW_W / 2 + point.x * scale * persp,
      y: VIEW_H / 2 - point.y * scale * persp,
      size,
      angle: (Math.sin(twist) * 0.9 + cube.v * 0.22) * 26 + jitter * 8,
      depth: point.z,
      fill: paletteFill(
        cube.palette,
        0.52 + depthT * 0.5 + jitter * 0.08 + (cube.v < 0 ? 0.05 : 0),
      ),
    });
  });

  projected.sort((a, b) => a.depth - b.depth);

  const dust = buildDust()
    .filter((_, index) => index % 5 === 0)
    .map((dot) => {
      const angle = dot.angle + dot.phase * 0.2;
      const z = Math.sin(angle) * dot.radius * 0.55;
      const persp = CAMERA_BASE_Z / (CAMERA_BASE_Z - z);
      const size = Math.max(4, dot.size * scale * 2.3 * persp);
      return {
        x: VIEW_W / 2 + Math.cos(angle) * dot.radius * scale * persp * 0.92,
        y: VIEW_H / 2 - dot.y * scale * persp * 0.9,
        size,
        fill: paletteFill(dot.palette, 0.72 + persp * 0.13),
        opacity: 0.42 + persp * 0.2,
      };
    });

  return { cubes: projected, dust };
}
