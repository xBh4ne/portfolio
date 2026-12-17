import { ArrowUpRight } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import imgHoverbox from "@/app/assets/projects/hoverbox.webp";
import imgNiccolo from "@/app/assets/projects/niccolo.webp";
import imgOstudio from "@/app/assets/projects/ostudio.webp";
import imgRecap from "@/app/assets/projects/recap.webp";
import imgSarnano from "@/app/assets/projects/sarnanocomix.webp";
import type { Translations } from "@/locales";
import AnimatedHeading from "./AnimatedHeading";
import AnimatedText from "./AnimatedText";
import Magnetic from "./Magnetic";

const TILE_REVEALS = [
  "reveal-scale",
  "reveal-left",
  "reveal-right",
  "reveal-tilt",
  "reveal-left",
];

const PROJECT_IMAGES: Record<string, StaticImageData> = {
  Niccolò: imgNiccolo,
  Ostudio: imgOstudio,
  "Sarnano Comix": imgSarnano,
  Hoverbox: imgHoverbox,
  Recap: imgRecap,
};

export default function ProjectsGrid({ t }: { t: Translations }) {
  const items = [...t.projects.items].sort((a, b) => b.year - a.year);

  return (
    <section id="projects" className="section projects">
      <div className="shell">
        <div className="section-head">
          <AnimatedHeading
            className="section-head__title"
            text={t.projects.title}
            effect="float"
          />
          <AnimatedText
            className="section-head__desc"
            text={t.projects.description}
          />
        </div>

        <div className="projects-grid">
          {items.map((item, index) => {
            const featured = index === 0;
            const online = Boolean(item.url);
            const image = PROJECT_IMAGES[item.name];

            return (
              <article
                className={`project-tile ${TILE_REVEALS[index] ?? "reveal-up"} ${featured ? "project-tile--featured" : ""}`}
                key={item.name}
              >
                <div className="project-tile__media">
                  <Image
                    src={image}
                    alt={`${item.name} — ${t.projects.previewAlt}`}
                    fill
                    placeholder="blur"
                    sizes={
                      featured
                        ? "(max-width: 900px) 92vw, (max-width: 1300px) 58vw, 760px"
                        : "(max-width: 900px) 92vw, (max-width: 1300px) 46vw, 620px"
                    }
                    quality={82}
                    className="project-tile__img"
                  />

                  <div className="project-tile__meta">
                    <div className="project-tile__badges">
                      <span className="project-tile__year">{item.year}</span>
                      {featured ? (
                        <span className="project-tile__latest">
                          {t.projects.latestLabel}
                        </span>
                      ) : null}
                    </div>
                    <span className="project-tile__status">
                      <i
                        className={`status-dot ${online ? "" : "status-dot--muted"}`}
                        aria-hidden="true"
                      />
                      {online
                        ? t.projects.status.online
                        : t.projects.status.offline}
                    </span>
                  </div>
                </div>

                <div className="project-tile__body">
                  <div className="project-tile__head">
                    <span className="project-tile__index" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="project-tile__title">{item.name}</h3>
                  </div>

                  <p className="project-tile__desc">{item.description}</p>

                  <div className="project-tile__footer">
                    {item.url ? (
                      <Magnetic strength={featured ? 6 : 4}>
                        <a
                          className="btn btn--primary btn--sm"
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${t.projects.buttons.visit} ${item.name} — ${t.common.opensInNewTab}`}
                        >
                          {t.projects.buttons.visit}
                          <ArrowUpRight size={16} aria-hidden="true" />
                        </a>
                      </Magnetic>
                    ) : (
                      <span
                        className="btn btn--disabled btn--sm"
                        aria-disabled="true"
                      >
                        {t.projects.buttons.offline}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
