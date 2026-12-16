import type { Translations } from "@/locales";
import CountUp from "./CountUp";

export default function StatsBand({ t }: { t: Translations }) {
  return (
    <section className="stats-band" aria-label={t.stats.ariaLabel}>
      <div className="shell">
        <div className="stats-grid">
          {t.hero.heroSideChips.map((chip, index) => (
            <div className="stat reveal" key={chip.description}>
              <span className="stat__index" aria-hidden="true">
                / 0{index + 1}
              </span>
              <span className="stat__value">
                <CountUp value={chip.title} />
              </span>
              <span className="stat__label">{chip.description}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
