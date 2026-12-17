export type CubePalette = "ivory" | "gold" | "charcoal";

export type SymbolStroke = {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  z: number;
  thickness: number;
  depth: number;
  palette: CubePalette;
};

export type SymbolJoint = {
  x: number;
  y: number;
  z: number;
  size: number;
  depth: number;
  palette: CubePalette;
};

export type SymbolShape = {
  id: string;
  x: number;
  y: number;
  z: number;
  rotZ: number;
  phase: number;
  floatAmp: number;
  floatSpeed: number;
  strokes: SymbolStroke[];
  joints: SymbolJoint[];
};

export type FloaterSpec = {
  radius: number;
  angle: number;
  y: number;
  flatten: number;
  speed: number;
  size: number;
  palette: CubePalette;
  phase: number;
  spin: number;
};

export type Vec3Out = {
  x: number;
  y: number;
  z: number;
};

export const CAMERA_FOV = 30;
export const CAMERA_BASE_Z = 8.4;
export const ORBIT_RADIUS = 2.3;
export const ORBIT_TILE_SIZE = 0.085;

const VIEW_W = 520;
const VIEW_H = 560;

const PALETTE_RGB: Record<CubePalette, [number, number, number]> = {
  ivory: [242, 238, 230],
  gold: [217, 164, 65],
  charcoal: [88, 83, 74],
};

function hash(x: number, y: number, seed: number) {
  const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453;
  return n - Math.floor(n);
}

function polyline(
  points: Array<[number, number]>,
  z: number,
  thickness: number,
  depth: number,
  palette: CubePalette,
): SymbolStroke[] {
  const strokes: SymbolStroke[] = [];
  for (let i = 0; i < points.length - 1; i += 1) {
    const [x1, y1] = points[i];
    const [x2, y2] = points[i + 1];
    strokes.push({ x1, y1, x2, y2, z, thickness, depth, palette });
  }
  return strokes;
}

function jointAt(
  points: Array<[number, number]>,
  z: number,
  thickness: number,
  depth: number,
  palette: CubePalette,
): SymbolJoint[] {
  return points.map(([x, y]) => ({
    x,
    y,
    z,
    size: thickness * 0.98,
    depth,
    palette,
  }));
}

function bracePoints(mirrored: boolean): Array<[number, number]> {
  const points: Array<[number, number]> = [
    [0.32, 1.04],
    [0.08, 1.04],
    [0.08, 0.2],
    [-0.22, 0],
    [0.08, -0.2],
    [0.08, -1.04],
    [0.32, -1.04],
  ];
  return mirrored
    ? points.map(([x, y]) => [-x, y] as [number, number])
    : points;
}

function buildShapes(): SymbolShape[] {
  const braceLeftPoints = bracePoints(false);
  const braceRightPoints = bracePoints(true);
  const braceStroke = 0.165;
  const braceDepth = 0.24;
  const bracketStroke = 0.185;
  const bracketDepth = 0.28;

  const shapes: SymbolShape[] = [
    {
      id: "brace-left",
      x: -1.84,
      y: 0.06,
      z: -0.42,
      rotZ: -0.07,
      phase: 0.4,
      floatAmp: 0.035,
      floatSpeed: 0.62,
      strokes: polyline(
        braceLeftPoints,
        0,
        braceStroke,
        braceDepth,
        "charcoal",
      ),
      joints: jointAt(
        braceLeftPoints.slice(1, -1),
        0,
        braceStroke,
        braceDepth,
        "charcoal",
      ),
    },
    {
      id: "brace-right",
      x: 1.84,
      y: 0.06,
      z: -0.42,
      rotZ: 0.07,
      phase: 2.1,
      floatAmp: 0.035,
      floatSpeed: 0.58,
      strokes: polyline(
        braceRightPoints,
        0,
        braceStroke,
        braceDepth,
        "charcoal",
      ),
      joints: jointAt(
        braceRightPoints.slice(1, -1),
        0,
        braceStroke,
        braceDepth,
        "charcoal",
      ),
    },
    {
      id: "bracket-left",
      x: -1.14,
      y: 0.12,
      z: 0.04,
      rotZ: 0,
      phase: 1.2,
      floatAmp: 0.04,
      floatSpeed: 0.7,
      strokes: [
        {
          x1: 0.4,
          y1: 0.86,
          x2: -0.4,
          y2: 0,
          z: 0,
          thickness: bracketStroke,
          depth: bracketDepth,
          palette: "ivory",
        },
        {
          x1: -0.4,
          y1: 0,
          x2: 0.4,
          y2: -0.86,
          z: 0,
          thickness: bracketStroke,
          depth: bracketDepth,
          palette: "ivory",
        },
      ],
      joints: jointAt([[-0.4, 0]], 0, bracketStroke, bracketDepth, "ivory"),
    },
    {
      id: "slash",
      x: -0.02,
      y: 0.14,
      z: 0.2,
      rotZ: 0,
      phase: 3.3,
      floatAmp: 0.045,
      floatSpeed: 0.66,
      strokes: [
        {
          x1: -0.4,
          y1: -0.89,
          x2: 0.32,
          y2: 0.89,
          z: 0,
          thickness: 0.215,
          depth: 0.31,
          palette: "gold",
        },
      ],
      joints: [],
    },
    {
      id: "bracket-right",
      x: 1.14,
      y: 0.12,
      z: 0.06,
      rotZ: 0,
      phase: 4.4,
      floatAmp: 0.04,
      floatSpeed: 0.73,
      strokes: [
        {
          x1: -0.4,
          y1: 0.86,
          x2: 0.4,
          y2: 0,
          z: 0,
          thickness: bracketStroke,
          depth: bracketDepth,
          palette: "ivory",
        },
        {
          x1: 0.4,
          y1: 0,
          x2: -0.4,
          y2: -0.86,
          z: 0,
          thickness: bracketStroke,
          depth: bracketDepth,
          palette: "ivory",
        },
      ],
      joints: jointAt([[0.4, 0]], 0, bracketStroke, bracketDepth, "ivory"),
    },
    {
      id: "semicolon",
      x: 1.5,
      y: -1.02,
      z: 0.62,
      rotZ: -0.08,
      phase: 5.1,
      floatAmp: 0.045,
      floatSpeed: 0.8,
      strokes: [
        {
          x1: 0.02,
          y1: -0.06,
          x2: -0.13,
          y2: -0.46,
          z: 0,
          thickness: 0.165,
          depth: 0.24,
          palette: "ivory",
        },
      ],
      joints: [
        {
          x: 0,
          y: 0.22,
          z: 0,
          size: 0.235,
          depth: 0.25,
          palette: "gold",
        },
      ],
    },
  ];

  return shapes;
}

const LAYOUT_SCALE = 0.92;

function scaleShape(shape: SymbolShape): SymbolShape {
  return {
    ...shape,
    x: shape.x * LAYOUT_SCALE,
    y: shape.y * LAYOUT_SCALE,
    z: shape.z * LAYOUT_SCALE,
    floatAmp: shape.floatAmp * LAYOUT_SCALE,
    strokes: shape.strokes.map((stroke) => ({
      ...stroke,
      x1: stroke.x1 * LAYOUT_SCALE,
      y1: stroke.y1 * LAYOUT_SCALE,
      x2: stroke.x2 * LAYOUT_SCALE,
      y2: stroke.y2 * LAYOUT_SCALE,
      z: stroke.z * LAYOUT_SCALE,
      thickness: stroke.thickness * LAYOUT_SCALE,
      depth: stroke.depth * LAYOUT_SCALE,
    })),
    joints: shape.joints.map((joint) => ({
      ...joint,
      x: joint.x * LAYOUT_SCALE,
      y: joint.y * LAYOUT_SCALE,
      z: joint.z * LAYOUT_SCALE,
      size: joint.size * LAYOUT_SCALE,
      depth: joint.depth * LAYOUT_SCALE,
    })),
  };
}

export const SYMBOL_SHAPES: SymbolShape[] = buildShapes().map(scaleShape);

export function buildFloaters(count = 118): FloaterSpec[] {
  const floaters: FloaterSpec[] = [];

  for (let index = 0; index < count; index += 1) {
    const h1 = hash(index, 1, 13);
    const h2 = hash(index, 2, 13);
    const h3 = hash(index, 3, 13);
    const h4 = hash(index, 4, 13);
    const h5 = hash(index, 5, 13);
    const near = h1 > 0.7;

    let palette: CubePalette = "ivory";
    if (h4 > 0.76) palette = "gold";
    else if (h4 < 0.14) palette = "charcoal";

    floaters.push({
      radius: near ? 1.05 + h3 * 0.75 : 1.55 + h3 * 0.88,
      angle: h2 * Math.PI * 2,
      y: (hash(index, 6, 13) - 0.5) * (near ? 2.2 : 3.7),
      flatten: 0.55 + h5 * 0.4,
      speed: (0.1 + h5 * 0.24) * (h1 > 0.5 ? 1 : -1),
      size:
        (near ? 0.028 + h5 * 0.038 : 0.021 + h5 * 0.034) +
        (palette === "gold" ? 0.006 : 0),
      palette,
      phase: h4 * Math.PI * 2,
      spin: (h1 - 0.5) * 1.6,
    });
  }

  return floaters;
}

function paletteFill(palette: CubePalette, brightness: number) {
  const [r, g, b] = PALETTE_RGB[palette];
  const bg: [number, number, number] = [11, 11, 12];
  const t = Math.min(1.12, Math.max(0.42, brightness));
  const mix = (channel: number, base: number) =>
    Math.round(channel * t + base * (1 - Math.min(1, t)));
  return `rgb(${mix(r, bg[0])}, ${mix(g, bg[1])}, ${mix(b, bg[2])})`;
}

export type ProjectedStroke = {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  width: number;
  fill: string;
  depth: number;
};

export type ProjectedCube = {
  x: number;
  y: number;
  size: number;
  fill: string;
  depth: number;
};

export type ProjectedDust = {
  x: number;
  y: number;
  size: number;
  fill: string;
  opacity: number;
};

export type FallbackScene = {
  strokes: ProjectedStroke[];
  cubes: ProjectedCube[];
  dust: ProjectedDust[];
};

export function projectFallbackScene(time = 0.4): FallbackScene {
  const scale =
    VIEW_H / (2 * CAMERA_BASE_Z * Math.tan((CAMERA_FOV * Math.PI) / 360));
  const yaw = 0.3;
  const pitch = -0.045;
  const sinYaw = Math.sin(yaw);
  const cosYaw = Math.cos(yaw);
  const sinPitch = Math.sin(pitch);
  const cosPitch = Math.cos(pitch);

  const projectPoint = (x: number, y: number, z: number) => {
    const x1 = x * cosYaw + z * sinYaw;
    const z1 = -x * sinYaw + z * cosYaw;
    const y2 = y * cosPitch - z1 * sinPitch;
    const z2 = y * sinPitch + z1 * cosPitch;
    const persp = CAMERA_BASE_Z / (CAMERA_BASE_Z - z2);
    return {
      x: VIEW_W / 2 + x1 * scale * persp,
      y: VIEW_H / 2 - y2 * scale * persp,
      persp,
      depth: z2,
    };
  };

  const strokes: ProjectedStroke[] = [];
  const cubes: ProjectedCube[] = [];

  for (const shape of SYMBOL_SHAPES) {
    const cosR = Math.cos(shape.rotZ);
    const sinR = Math.sin(shape.rotZ);
    const local = (x: number, y: number, z: number) => ({
      x: shape.x + x * cosR - y * sinR,
      y: shape.y + x * sinR + y * cosR,
      z: shape.z + z,
    });

    for (const stroke of shape.strokes) {
      const pa = local(stroke.x1, stroke.y1, stroke.z);
      const pb = local(stroke.x2, stroke.y2, stroke.z);
      const a = projectPoint(pa.x, pa.y, pa.z);
      const b = projectPoint(pb.x, pb.y, pb.z);
      const avgDepth = (a.depth + b.depth) / 2;
      const brightness =
        0.58 + Math.min(1, Math.max(0, 0.5 + avgDepth / 1.5)) * 0.38;
      strokes.push({
        x1: a.x,
        y1: a.y,
        x2: b.x,
        y2: b.y,
        width: stroke.thickness * scale * ((a.persp + b.persp) / 2) * 0.92,
        fill: paletteFill(stroke.palette, brightness),
        depth: avgDepth,
      });
    }

    for (const joint of shape.joints) {
      const p = local(joint.x, joint.y, joint.z);
      const projected = projectPoint(p.x, p.y, p.z);
      const brightness = 0.58 + (0.5 + projected.depth / 1.5) * 0.38;
      cubes.push({
        x: projected.x,
        y: projected.y,
        size: joint.size * scale * projected.persp * 0.92,
        fill: paletteFill(joint.palette, brightness),
        depth: projected.depth,
      });
    }
  }

  const floaters = buildFloaters();
  for (let index = 0; index < floaters.length; index += 1) {
    const dot = floaters[index];
    const angle = dot.angle + time * dot.speed;
    const radius = dot.radius + Math.sin(time * 0.62 + dot.phase) * 0.1;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius * dot.flatten;
    const y = dot.y + Math.sin(time * 0.8 + dot.phase) * 0.14;
    const projected = projectPoint(x, y, z);
    const size = Math.max(2.4, dot.size * scale * projected.persp);
    cubes.push({
      x: projected.x,
      y: projected.y,
      size,
      fill: paletteFill(dot.palette, 0.74 + projected.persp * 0.14),
      depth: projected.depth,
    });
  }

  cubes.sort((a, b) => a.depth - b.depth);

  const dust = floaters
    .filter((_, index) => index % 6 === 0)
    .map((dot) => {
      const angle = dot.angle + dot.phase * 0.4;
      const z = Math.sin(angle) * dot.radius * 0.4;
      const projected = projectPoint(
        Math.cos(angle) * dot.radius * 0.9,
        dot.y * 0.9,
        z,
      );
      return {
        x: projected.x,
        y: projected.y,
        size: Math.max(2, dot.size * scale * 1.7 * projected.persp),
        fill: paletteFill(dot.palette, 0.66 + projected.persp * 0.12),
        opacity: 0.45 + projected.persp * 0.18,
      };
    });

  return { strokes, cubes, dust };
}
