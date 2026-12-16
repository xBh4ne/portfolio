import type { CSSProperties } from "react";
import { STACK_GROUPS, STACK_LABELS } from "@/lib/site";
import type { Translations } from "@/locales";
import { PixelStar } from "./icons/PixelMark";
import SectionLabel from "./SectionLabel";

const GROUP_ORDER = ["frontend", "backend", "workflow"] as const;
const GROUP_INDEX: Record<(typeof GROUP_ORDER)[number], string> = {
  frontend: "01",
  backend: "02",
  workflow: "03",
};

export default function TechStack({ t }: { t: Translations }) {
  return (
    <section id="stack" className="section section--line stack">
      <div className="shell">
        <SectionLabel
          index={t.sections.stack.index}
          label={t.sections.stack.label}
        />

        <div className="section-head">
          <h2 className="section-head__title reveal">
            {t.techStack.title}
            <PixelStar className="section-head__star" />
          </h2>
          <p className="section-head__desc reveal">{t.techStack.description}</p>
        </div>

        <div className="stack-grid">
          {GROUP_ORDER.map((group) => {
            const category = t.techStack.categories[group];
            const items = STACK_GROUPS[group];
            const featured = group === "frontend";

            return (
              <article
                key={group}
                className={`stack-card stack-card--${group} reveal`}
              >
                <header className="stack-card__head">
                  <span className="stack-card__num" aria-hidden="true">
                    {GROUP_INDEX[group]}
                  </span>
                  <h3 className="stack-card__title">{category.label}</h3>
                  <span className="stack-card__count" aria-hidden="true">
                    {String(items.length).padStart(2, "0")}
                  </span>
                </header>
                <p className="stack-card__note">{category.note}</p>

                <ul className="stack-chips">
                  {items.map((item, index) => (
                    <li
                      key={item}
                      className="stack-chip"
                      style={{ "--chip": index } as CSSProperties}
                    >
                      <span className="stack-chip__dot" aria-hidden="true" />
                      {STACK_LABELS[item] ?? item}
                    </li>
                  ))}
                </ul>

                {featured ? (
                  <span className="stack-card__glyph" aria-hidden="true">
                    {"{ }"}
                  </span>
                ) : null}
                {group === "backend" ? (
                  <span
                    className="stack-card__glyph stack-card__glyph--terminal"
                    aria-hidden="true"
                  >
                    &gt;_
                  </span>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
