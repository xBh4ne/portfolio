import type { CSSProperties } from "react";
import type { Translations } from "@/locales";
import AnimatedHeading from "./AnimatedHeading";
import AnimatedText from "./AnimatedText";

const AXIS_START = 2017;
const AXIS_END = 2027;
const NOW = 2026.92;
const AXIS_YEARS = Array.from(
  { length: AXIS_END - AXIS_START },
  (_, index) => AXIS_START + index,
);

function pct(year: number) {
  return `${((year - AXIS_START) / (AXIS_END - AXIS_START)) * 100}%`;
}

function rangeStyle(start: number, end: number) {
  return {
    "--start": pct(start),
    "--end": pct(end),
  } as CSSProperties;
}

type WorkEntry = Translations["experience"]["work"][number];
type EducationEntry = Translations["experience"]["education"][number];

function WorkEntryCard({ entry }: { entry: WorkEntry }) {
  const side = entry.align === "end" ? "end" : "start";

  return (
    <article
      className={`timeline__work-entry timeline__work-entry--${side}`}
      style={rangeStyle(entry.start, entry.end)}
    >
      <div className="timeline__work-callout">
        <div className="timeline__entry-top">
          <span className="timeline__entry-date">{entry.date}</span>
          <span className="timeline__entry-duration">{entry.duration}</span>
        </div>
        <h3 className="timeline__work-title">{entry.title}</h3>
        <p className="timeline__work-sub">{entry.subtitle}</p>
      </div>
    </article>
  );
}

function EducationEntryCard({
  entry,
  gradeLabel,
}: {
  entry: EducationEntry;
  gradeLabel: string;
}) {
  return (
    <article
      className="timeline__edu-entry"
      style={rangeStyle(entry.start, entry.end)}
    >
      <div className="timeline__entry-top">
        <span className="timeline__entry-date">{entry.date}</span>
        <span className="timeline__entry-duration">{entry.duration}</span>
      </div>
      <h3 className="timeline__edu-title">{entry.title}</h3>
      <p className="timeline__edu-sub">{entry.subtitle}</p>
      <p className="timeline__edu-grade">
        <span>{gradeLabel}</span>
        <strong>{entry.grade}</strong>
      </p>
    </article>
  );
}

export default function Experience({ t }: { t: Translations }) {
  const { experience } = t;
  const milestones = experience.work.length + experience.education.length;

  return (
    <section id="experience" className="section experience">
      <div className="shell">
        <div className="section-head">
          <AnimatedHeading
            className="section-head__title"
            text={`${experience.title}.`}
          />
          <AnimatedText
            className="section-head__desc"
            text={experience.description}
          />
        </div>

        <div className="timeline reveal-up">
          <span
            className="timeline__corner timeline__corner--tl"
            aria-hidden="true"
          />
          <span
            className="timeline__corner timeline__corner--tr"
            aria-hidden="true"
          />
          <span
            className="timeline__corner timeline__corner--bl"
            aria-hidden="true"
          />
          <span
            className="timeline__corner timeline__corner--br"
            aria-hidden="true"
          />

          <div className="timeline__bar">
            <div className="timeline__bar-group">
              <span className="timeline__pulse" aria-hidden="true" />
              <span className="timeline__bar-label">
                {experience.timelineLabel}
              </span>
              <span className="timeline__bar-sep" aria-hidden="true">
                /
              </span>
              <span className="timeline__bar-range">2017 — 2026</span>
            </div>
            <div className="timeline__bar-group timeline__bar-group--meta">
              <span className="timeline__bar-count">
                {String(milestones).padStart(2, "0")}{" "}
                {experience.milestonesLabel}
              </span>
              <span className="timeline__bar-swipe" aria-hidden="true">
                {experience.scrollHint} →
              </span>
            </div>
          </div>

          <section
            className="timeline__scroll"
            aria-label={experience.timelineLabel}
            tabIndex={0}
            data-lenis-prevent
          >
            <div className="timeline__canvas">
              <div className="timeline__row timeline__row--axis">
                <div className="timeline__row-label timeline__row-label--axis">
                  <span className="timeline__row-index" aria-hidden="true">
                    {"//"}
                  </span>
                  <span className="timeline__row-name">
                    {experience.axisLabel}
                  </span>
                </div>
                <div className="timeline__lane timeline__lane--axis">
                  <div className="timeline__ticks" aria-hidden="true">
                    {AXIS_YEARS.map((year) => (
                      <span
                        className="timeline__tick"
                        style={{ left: pct(year) }}
                        key={year}
                      >
                        {year}
                      </span>
                    ))}
                    <span
                      className="timeline__now-label"
                      style={{ left: pct(NOW) }}
                    >
                      {experience.nowLabel}
                    </span>
                  </div>
                </div>
              </div>

              <div className="timeline__row timeline__row--education">
                <div className="timeline__row-label">
                  <span className="timeline__row-index" aria-hidden="true">
                    01
                  </span>
                  <span className="timeline__row-name">
                    {experience.educationLabel}
                  </span>
                </div>
                <div className="timeline__lane timeline__lane--education">
                  {experience.education.map((entry) => (
                    <EducationEntryCard
                      key={entry.title}
                      entry={entry}
                      gradeLabel={experience.gradeLabel}
                    />
                  ))}
                  <span
                    className="timeline__now-line"
                    aria-hidden="true"
                    style={{ left: pct(NOW) }}
                  />
                </div>
              </div>

              <div className="timeline__row timeline__row--work">
                <div className="timeline__row-label">
                  <span className="timeline__row-index" aria-hidden="true">
                    02
                  </span>
                  <span className="timeline__row-name">
                    {experience.workLabel}
                  </span>
                </div>
                <div className="timeline__lane timeline__lane--work">
                  {experience.work.map((entry) => (
                    <WorkEntryCard entry={entry} key={entry.title} />
                  ))}
                  <span
                    className="timeline__now-line"
                    aria-hidden="true"
                    style={{ left: pct(NOW) }}
                  />
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
