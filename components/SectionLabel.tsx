import { PixelStar } from "./icons/PixelMark";

export default function SectionLabel({
  index,
  label,
  className = "",
}: {
  index: string;
  label: string;
  className?: string;
}) {
  return (
    <p className={`section-label reveal ${className}`}>
      <PixelStar className="section-label__star" />
      <span className="section-label__text">
        …/ {index} — {label} …
      </span>
      <span className="section-label__line" aria-hidden="true" />
    </p>
  );
}
