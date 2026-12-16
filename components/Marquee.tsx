import { PixelStar } from "./icons/PixelMark";

export default function Marquee({ items }: { items: string[] }) {
  const entries = [0, 1].flatMap((copy) =>
    items.map((item) => ({ key: `${copy}-${item}`, label: item })),
  );

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {["first", "second"].map((group) => (
          <div className="marquee__group" key={group}>
            {entries.map((entry) => (
              <span className="marquee__item" key={entry.key}>
                <span>{entry.label}</span>
                <PixelStar className="marquee__star" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
