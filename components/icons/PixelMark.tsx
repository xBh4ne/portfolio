type IconProps = {
  className?: string;
};

const J = ["01111", "00010", "00010", "00010", "10010", "10010", "01100"];

const B = ["11110", "10001", "10001", "11110", "10001", "10001", "11110"];

function buildCells(rows: string[], offsetX: number) {
  const cells: Array<{ x: number; y: number }> = [];
  rows.forEach((row, y) => {
    row.split("").forEach((cell, x) => {
      if (cell === "1") {
        cells.push({ x: offsetX + x * 2, y: y * 2 });
      }
    });
  });
  return cells;
}

const J_CELLS = buildCells(J, 0);
const B_CELLS = buildCells(B, 12);

export function PixelMark({ className }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="-0.5 -0.5 23 14.5"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {J_CELLS.map((cell) => (
        <rect
          key={`j-${cell.x}-${cell.y}`}
          x={cell.x + 0.45}
          y={cell.y + 0.45}
          width="1.6"
          height="1.6"
          fill="currentColor"
        />
      ))}
      {B_CELLS.map((cell) => (
        <rect
          key={`b-${cell.x}-${cell.y}`}
          x={cell.x + 0.45}
          y={cell.y + 0.45}
          width="1.6"
          height="1.6"
          fill="currentColor"
        />
      ))}
      <rect x="21.7" y="-0.4" width="1.6" height="1.6" fill="#e8b24c" />
    </svg>
  );
}

export function PixelStar({ className }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 7 7"
      shapeRendering="crispEdges"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M3 0h1v2h1v1h2v1H5v1H4v2H3V5H2V4H0V3h2V2h1V0Z"
        fill="currentColor"
      />
    </svg>
  );
}
