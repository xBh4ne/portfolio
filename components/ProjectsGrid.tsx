"use client";

import { ArrowUpRight, LayoutGrid, List as ListIcon } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import { useEffect, useState } from "react";
import imgHoverbox from "@/app/assets/projects/hoverbox.webp";
import imgNiccolo from "@/app/assets/projects/niccolo.webp";
import imgOstudio from "@/app/assets/projects/ostudio.webp";
import imgRecap from "@/app/assets/projects/recap.webp";
import imgSarnano from "@/app/assets/projects/sarnanocomix.webp";
import {
  type ProjectsView,
  readProjectsView,
  setProjectsView,
} from "@/lib/projects-view";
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

export default function ProjectsGrid({
  t,
  opensInNewTab,
}: {
  t: Translations["projects"];
  opensInNewTab: string;
}) {
  const items = [...t.items].sort((a, b) => b.year - a.year);
  const [view, setViewState] = useState<ProjectsView>("grid");

  useEffect(() => {
    setViewState(readProjectsView());
  }, []);

  const handleViewChange = (next: ProjectsView) => {
    setProjectsView(next);
    setViewState(next);
  };

  return (
    <section id="projects" className="section projects">
      <div className="shell">
        <div className="section-head">
          <AnimatedHeading className="section-head__title" text={t.title} />
          <AnimatedText className="section-head__desc" text={t.description} />
        </div>

        <div className="projects-toolbar">
          <span className="projects-toolbar__label" aria-hidden="true">
            {t.view.label}
          </span>
          <div className="view-switch">
            <button
              type="button"
              className="view-switch__btn view-switch__btn--grid"
              aria-pressed={view === "grid"}
              aria-controls="projects-collection"
              onClick={() => handleViewChange("grid")}
            >
              <LayoutGrid size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>{t.view.grid}</span>
            </button>
            <button
              type="button"
              className="view-switch__btn view-switch__btn--list"
              aria-pressed={view === "list"}
              aria-controls="projects-collection"
              onClick={() => handleViewChange("list")}
            >
              <ListIcon size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>{t.view.list}</span>
            </button>
          </div>
        </div>

        <div className="projects-grid" id="projects-collection">
          {items.map((item, index) => {
            const featured = index === 0;
            const online = Boolean(item.url);
            const image = PROJECT_IMAGES[item.name];
            const listSizes = "(max-width: 760px) 104px, 260px";
            const imageSizes =
              view === "list"
                ? listSizes
                : featured
                  ? "(max-width: 900px) 92vw, (max-width: 1300px) 58vw, 760px"
                  : "(max-width: 900px) 92vw, (max-width: 1300px) 46vw, 620px";

            return (
              <article
                className={`project-tile ${TILE_REVEALS[index] ?? "reveal-up"} ${featured ? "project-tile--featured" : ""}`}
                key={item.name}
              >
                <div className="project-tile__media">
                  <Image
                    src={image}
                    alt={`${item.name} — ${t.previewAlt}`}
                    fill
                    placeholder="blur"
                    sizes={imageSizes}
                    quality={82}
                    className="project-tile__img"
                  />

                  <div className="project-tile__meta">
                    <div className="project-tile__badges">
                      <span className="project-tile__year">{item.year}</span>
                      {featured ? (
                        <span className="project-tile__latest">
                          {t.latestLabel}
                        </span>
                      ) : null}
                    </div>
                    <span className="project-tile__status">
                      <i
                        className={`status-dot ${online ? "" : "status-dot--muted"}`}
                        aria-hidden="true"
                      />
                      {online ? t.status.online : t.status.offline}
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

                  <div className="project-tile__inline-meta">
                    <span className="project-tile__year">{item.year}</span>
                    {featured ? (
                      <span className="project-tile__latest">
                        {t.latestLabel}
                      </span>
                    ) : null}
                    <span className="project-tile__status">
                      <i
                        className={`status-dot ${online ? "" : "status-dot--muted"}`}
                        aria-hidden="true"
                      />
                      {online ? t.status.online : t.status.offline}
                    </span>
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
                          aria-label={`${t.buttons.visit} ${item.name} — ${opensInNewTab}`}
                        >
                          {t.buttons.visit}
                          <ArrowUpRight size={16} aria-hidden="true" />
                        </a>
                      </Magnetic>
                    ) : (
                      <span
                        className="btn btn--disabled btn--sm"
                        aria-disabled="true"
                      >
                        {t.buttons.offline}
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
