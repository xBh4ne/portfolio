import type { Translations } from "@/locales";
import AnimatedHeading from "./AnimatedHeading";
import AnimatedText from "./AnimatedText";

type ExperienceEntry = {
  date: string;
  tag: string;
  title: string;
  subtitle: string;
  grade?: string;
  points?: string[];
};

type ExperienceColumnProps = {
  label: string;
  entries: ExperienceEntry[];
  side: "left" | "right";
  gradeLabel: string;
};

function ExperienceColumn({
  label,
  entries,
  side,
  gradeLabel,
}: ExperienceColumnProps) {
  return (
    <div className={`experience__column experience__column--${side}`}>
      <div className="experience__column-head reveal-up">
        <h3 className="experience__column-title">{label}</h3>
        <span className="experience__column-count" aria-hidden="true">
          {String(entries.length).padStart(2, "0")}
        </span>
      </div>

      <div className="experience__list">
        {entries.map((entry, index) => (
          <article
            className={`experience-item reveal-${side}`}
            key={`${entry.title}-${entry.date}`}
          >
            <div className="experience-item__meta">
              <span className="experience-item__index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="experience-item__date">{entry.date}</span>
              <span className="experience-item__tag">{entry.tag}</span>
            </div>

            <h4 className="experience-item__title">{entry.title}</h4>
            <p className="experience-item__subtitle">{entry.subtitle}</p>

            {entry.points?.length ? (
              <ul className="experience-item__points">
                {entry.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            ) : null}

            {entry.grade ? (
              <p className="experience-item__grade">
                <span className="experience-item__grade-label">
                  {gradeLabel}
                </span>
                <span className="experience-item__grade-value">
                  {entry.grade}
                </span>
              </p>
            ) : null}
          </article>
        ))}
      </div>
    </div>
  );
}

export default function Experience({ t }: { t: Translations }) {
  return (
    <section id="experience" className="section experience">
      <div className="shell">
        <div className="section-head">
          <AnimatedHeading
            className="section-head__title"
            text={`${t.experience.title}.`}
          />
          <AnimatedText
            className="section-head__desc"
            text={t.experience.description}
          />
        </div>

        <div className="experience__board">
          <ExperienceColumn
            label={t.experience.workLabel}
            entries={t.experience.work}
            side="left"
            gradeLabel={t.experience.gradeLabel}
          />
          <ExperienceColumn
            label={t.experience.educationLabel}
            entries={t.experience.education}
            side="right"
            gradeLabel={t.experience.gradeLabel}
          />
        </div>
      </div>
    </section>
  );
}
