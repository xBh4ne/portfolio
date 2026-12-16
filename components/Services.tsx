import {
  ArrowUpRight,
  Code2,
  MousePointer2,
  Shapes,
  TrendingUp,
} from "lucide-react";
import type { Translations } from "@/locales";
import SectionLabel from "./SectionLabel";

const SERVICE_ICONS = [MousePointer2, Shapes, Code2, TrendingUp];

export default function Services({ t }: { t: Translations }) {
  return (
    <section id="services" className="section section--line services">
      <div className="shell">
        <SectionLabel
          index={t.sections.services.index}
          label={t.sections.services.label}
        />

        <div className="section-head">
          <h2 className="section-head__title reveal">
            {t.services.title}
            <span className="serif-accent">.</span>
          </h2>
          <p className="section-head__desc reveal">{t.services.subtitle}</p>
        </div>

        <div className="service-list">
          {t.features.map((feature, index) => {
            const Icon = SERVICE_ICONS[index] ?? Code2;
            return (
              <article className="service-row reveal" key={feature.title}>
                <span className="service-row__index" aria-hidden="true">
                  0{index + 1}
                </span>
                <span className="service-row__icon" aria-hidden="true">
                  <Icon size={20} strokeWidth={1.6} />
                </span>
                <h3 className="service-row__title">{feature.title}</h3>
                <p className="service-row__desc">{feature.description}</p>
                <span className="service-row__arrow" aria-hidden="true">
                  <ArrowUpRight size={22} strokeWidth={1.6} />
                </span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
