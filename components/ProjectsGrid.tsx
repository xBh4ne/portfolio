"use client";

import {
  ArrowUpRight,
  ChevronDown,
  LayoutGrid,
  List as ListIcon,
} from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import { type CSSProperties, useEffect, useState } from "react";
import imgEasyweather from "@/app/assets/projects/easyweather.webp";
import imgHackhub from "@/app/assets/projects/hackhub.webp";
import imgHoverbox from "@/app/assets/projects/hoverbox.webp";
import imgNiccolo from "@/app/assets/projects/niccolo.webp";
import imgOstudio from "@/app/assets/projects/ostudio.webp";
import imgRecap from "@/app/assets/projects/recap.webp";
import imgSarnano from "@/app/assets/projects/sarnanocomix.webp";
import imgStudentspace from "@/app/assets/projects/studentspace.webp";
import {
  isMobileProjectsViewport,
  PROJECTS_MOBILE_QUERY,
  type ProjectsView,
  readStoredProjectsView,
  setProjectsView,
} from "@/lib/projects-view";
import type { Translations } from "@/locales";
import AnimatedHeading from "./AnimatedHeading";
import AnimatedText from "./AnimatedText";
import { GitHubIcon } from "./icons/BrandIcons";
import Magnetic from "./Magnetic";

const INITIAL_VISIBLE = 5;

const TILE_REVEALS = [
  "reveal-scale",
  "reveal-left",
  "reveal-right",
  "reveal-tilt",
  "reveal-left",
];

const CODE_PREVIEWS = new Set(["HackHub"]);

const PROJECT_IMAGES: Record<string, StaticImageData> = {
  HackHub: imgHackhub,
  StudentSpace: imgStudentspace,
  EasyWeather: imgEasyweather,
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
  const items = t.items;
  const [view, setViewState] = useState<ProjectsView>("grid");
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(PROJECTS_MOBILE_QUERY);
    const syncView = () => {
      if (media.matches) {
        document.documentElement.dataset.projectsView = "grid";
        setViewState("grid");
        return;
      }
      const next = readStoredProjectsView();
      document.documentElement.dataset.projectsView = next;
      setViewState(next);
    };

    syncView();
    media.addEventListener("change", syncView);
    return () => media.removeEventListener("change", syncView);
  }, []);

  const handleViewChange = (next: ProjectsView) => {
    if (isMobileProjectsViewport()) return;
    setProjectsView(next);
    setViewState(next);
  };

  const hasMore = items.length > INITIAL_VISIBLE;
  const visibleItems = expanded ? items : items.slice(0, INITIAL_VISIBLE);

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
          {visibleItems.map((item, index) => {
            const featured = index === 0;
            const isGithub = item.source === "github";
            const online = Boolean(item.url);
            const image = PROJECT_IMAGES[item.name];
            const isExtra = index >= INITIAL_VISIBLE;
            const revealClass = isExtra
              ? "project-tile--more"
              : (TILE_REVEALS[index] ?? "reveal-up");
            const statusText = isGithub
              ? t.status.openSource
              : online
                ? t.status.online
                : t.status.offline;
            const listSizes = "(max-width: 760px) 104px, 260px";
            const imageSizes =
              view === "list"
                ? listSizes
                : featured
                  ? "(max-width: 900px) 92vw, (max-width: 1300px) 58vw, 760px"
                  : "(max-width: 900px) 92vw, (max-width: 1300px) 46vw, 620px";
            const tileStyle = isExtra
              ? ({
                  "--more-index": index - INITIAL_VISIBLE,
                } as CSSProperties)
              : undefined;

            return (
              <article
                className={`project-tile ${revealClass} ${featured ? "project-tile--featured" : ""}`}
                key={item.name}
                style={tileStyle}
              >
                <div className="project-tile__media">
                  <Image
                    src={image}
                    alt={`${item.name} — ${t.previewAlt}`}
                    fill
                    placeholder="blur"
                    sizes={imageSizes}
                    quality={82}
                    className={`project-tile__img${CODE_PREVIEWS.has(item.name) ? " project-tile__img--code" : ""}`}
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
                      {statusText}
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
                      {statusText}
                    </span>
                  </div>

                  <div className="project-tile__tags">
                    {item.tags.map((tag) => (
                      <span className="project-tile__tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  <p className="project-tile__desc">{item.description}</p>

                  <div className="project-tile__footer">
                    {item.url ? (
                      <Magnetic strength={featured ? 6 : 4}>
                        <a
                          className={`btn btn--primary btn--sm ${isGithub ? "project-tile__github" : ""}`}
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={
                            isGithub
                              ? `${item.name} — ${t.buttons.github} — ${opensInNewTab}`
                              : `${t.buttons.visit} ${item.name} — ${opensInNewTab}`
                          }
                        >
                          {isGithub ? (
                            <>
                              <GitHubIcon className="project-tile__github-icon" />
                              {t.buttons.github}
                            </>
                          ) : (
                            <>
                              {t.buttons.visit}
                              <ArrowUpRight size={16} aria-hidden="true" />
                            </>
                          )}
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

        {hasMore ? (
          <div className="projects-more">
            <button
              type="button"
              className="btn btn--ghost projects-more__btn"
              aria-expanded={expanded}
              aria-controls="projects-collection"
              onClick={() => setExpanded((value) => !value)}
            >
              {expanded ? t.more.hide : t.more.show}
              <ChevronDown size={16} aria-hidden="true" />
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
