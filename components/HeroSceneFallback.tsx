import { projectFallbackScene } from "@/lib/hero-code";

function buildFallbackSvg() {
  const { strokes, cubes, dust } = projectFallbackScene(0.4);

  const dustMarkup = dust
    .map(
      (dot) =>
        `<rect x="${(dot.x - dot.size / 2).toFixed(1)}" y="${(dot.y - dot.size / 2).toFixed(1)}" width="${dot.size.toFixed(1)}" height="${dot.size.toFixed(1)}" fill="${dot.fill}" opacity="${dot.opacity.toFixed(2)}"/>`,
    )
    .join("");

  const strokeMarkup = strokes
    .map(
      (stroke) =>
        `<line x1="${stroke.x1.toFixed(1)}" y1="${stroke.y1.toFixed(1)}" x2="${stroke.x2.toFixed(1)}" y2="${stroke.y2.toFixed(1)}" stroke="${stroke.fill}" stroke-width="${stroke.width.toFixed(1)}" stroke-linecap="round"/>`,
    )
    .join("");

  const cubeMarkup = cubes
    .map(
      (cube) =>
        `<rect x="${(cube.x - cube.size / 2).toFixed(1)}" y="${(cube.y - cube.size / 2).toFixed(1)}" width="${cube.size.toFixed(1)}" height="${cube.size.toFixed(1)}" rx="${(cube.size * 0.18).toFixed(1)}" fill="${cube.fill}"/>`,
    )
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 560"><ellipse cx="260" cy="280" rx="238" ry="92" fill="none" stroke="#f2eee6" stroke-opacity="0.4" stroke-width="1.5" transform="rotate(-18 260 280)"/><g>${dustMarkup}</g><g>${strokeMarkup}</g><g>${cubeMarkup}</g></svg>`;
}

const FALLBACK_URI = `url("data:image/svg+xml,${encodeURIComponent(buildFallbackSvg())}")`;

export default function HeroSceneFallback() {
  return (
    <div
      className="hero-3d__fallback"
      aria-hidden="true"
      style={{ backgroundImage: FALLBACK_URI }}
    />
  );
}
