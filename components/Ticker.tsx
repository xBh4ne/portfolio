export default function Ticker({
  items,
  reverse = false,
}: {
  items: string[];
  reverse?: boolean;
}) {
  const loop = [...items, ...items, ...items];
  const entries = loop.map((label, position) => ({
    key: `${position}-${label}`,
    label,
  }));

  return (
    <div
      className={`ticker ${reverse ? "ticker--reverse" : ""}`}
      aria-hidden="true"
    >
      <div className="ticker__track">
        {["first", "second"].map((group) => (
          <div className="ticker__group" key={group}>
            {entries.map((entry) => (
              <span className="ticker__item" key={`${group}-${entry.key}`}>
                <span>{entry.label}</span>
                <span className="ticker__sep" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
