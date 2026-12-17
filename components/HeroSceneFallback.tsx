import { projectFallbackScene } from "@/lib/hero-ribbon";

function buildFallbackSvg() {
  const { cubes, dust } = projectFallbackScene(0.55);

  const dustMarkup = dust
    .map(
      (dot) =>
        `<rect x="${(dot.x - dot.size / 2).toFixed(1)}" y="${(dot.y - dot.size / 2).toFixed(1)}" width="${dot.size.toFixed(1)}" height="${dot.size.toFixed(1)}" fill="${dot.fill}" opacity="${dot.opacity.toFixed(2)}"/>`,
    )
    .join("");

  const cubeMarkup = cubes
    .map(
      (cube) =>
        `<rect x="${(-cube.size / 2).toFixed(2)}" y="${(-cube.size / 2).toFixed(2)}" width="${cube.size.toFixed(2)}" height="${cube.size.toFixed(2)}" rx="${(cube.size * 0.17).toFixed(2)}" fill="${cube.fill}" transform="translate(${cube.x.toFixed(1)} ${cube.y.toFixed(1)}) rotate(${cube.angle.toFixed(1)})"/>`,
    )
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 560"><ellipse cx="260" cy="284" rx="212" ry="88" fill="none" stroke="#f2eee6" stroke-opacity="0.16" stroke-width="1.2" transform="rotate(-19 260 284)"/><g>${dustMarkup}</g><g>${cubeMarkup}</g></svg>`;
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
