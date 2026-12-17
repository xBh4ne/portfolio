import type { Translations } from "@/locales";
import AnimatedHeading from "./AnimatedHeading";
import AnimatedText from "./AnimatedText";

export default function Services({ t }: { t: Translations }) {
  return (
    <section id="services" className="section services">
      <div className="shell">
        <div className="section-head">
          <AnimatedHeading
            className="section-head__title"
            text={`${t.services.title}.`}
            effect="float"
          />
          <AnimatedText
            className="section-head__desc"
            text={t.services.subtitle}
          />
        </div>

        <div className="service-list">
          {t.features.map((feature, index) => (
            <article
              className={`service-row ${index % 2 === 0 ? "reveal-left" : "reveal-right"}`}
              key={feature.title}
            >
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
