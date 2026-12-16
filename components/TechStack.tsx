import { STACK_GROUPS, STACK_LABELS } from "@/lib/site";
import type { Translations } from "@/locales";

const GROUP_ORDER = ["frontend", "backend", "workflow"] as const;

export default function TechStack({ t }: { t: Translations }) {
  return (
    <section id="stack" className="section stack">
      <div className="shell">
        <div className="section-head">
          <h2 className="section-head__title reveal">{t.techStack.title}</h2>
          <p className="section-head__desc reveal">{t.techStack.description}</p>
        </div>

        <div className="stack-grid reveal">
          {GROUP_ORDER.map((group) => (
            <div className="stack-group" key={group}>
              <h3 className="stack-group__title">
                {t.techStack.categories[group].label}
              </h3>
              <ul className="stack-list">
                {STACK_GROUPS[group].map((item) => (
                  <li className="stack-list__item" key={item}>
                    {STACK_LABELS[item] ?? item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
