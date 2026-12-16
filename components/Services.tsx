import type { Translations } from "@/locales";

export default function Services({ t }: { t: Translations }) {
  return (
    <section id="services" className="section services">
      <div className="shell">
        <div className="section-head">
          <h2 className="section-head__title reveal">{t.services.title}.</h2>
          <p className="section-head__desc reveal">{t.services.subtitle}</p>
        </div>

        <div className="service-list">
          {t.features.map((feature, index) => (
            <article className="service-row reveal" key={feature.title}>
              <span className="service-row__index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="service-row__title">{feature.title}</h3>
              <p className="service-row__desc">{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
