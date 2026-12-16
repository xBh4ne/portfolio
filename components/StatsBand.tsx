import type { Translations } from "@/locales";
import CountUp from "./CountUp";

export default function StatsBand({ t }: { t: Translations }) {
  return (
    <section className="stats-band" aria-label={t.stats.ariaLabel}>
      <div className="shell">
        <dl className="stats-grid">
          {t.hero.heroSideChips.map((chip) => (
            <div className="stat" key={chip.description}>
              <dt className="stat__label">{chip.description}</dt>
              <dd className="stat__value">
                <CountUp value={chip.title} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
