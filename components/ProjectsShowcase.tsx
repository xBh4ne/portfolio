"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import imgHoverbox from "@/app/assets/projects/hoverbox.webp";
import imgNiccolo from "@/app/assets/projects/niccolo.webp";
import imgOstudio from "@/app/assets/projects/ostudio.webp";
import imgRecap from "@/app/assets/projects/recap.webp";
import imgSarnano from "@/app/assets/projects/sarnanocomix.webp";
import { interpolate } from "@/lib/format";
import { useMotionPreference } from "@/lib/motion-preference";
import type { Translations } from "@/locales";
import { PixelStar } from "./icons/PixelMark";
import SectionLabel from "./SectionLabel";

const PROJECT_IMAGES: StaticImageData[] = [
  imgNiccolo,
  imgOstudio,
  imgSarnano,
  imgHoverbox,
  imgRecap,
];

const slideVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? 48 : -48,
  }),
  center: { opacity: 1, x: 0 },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? -48 : 48,
  }),
};

type ProjectsShowcaseProps = {
  t: Translations;
};

export default function ProjectsShowcase({ t }: ProjectsShowcaseProps) {
  const { enabled } = useMotionPreference();
  const items = t.projects.items;
  const count = items.length;
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const swipeRef = useRef<{ x: number; y: number } | null>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const activeTabRef = useRef<HTMLButtonElement>(null);

  const paginate = (step: number) => {
    setDirection(step);
    setIndex((previous) => (previous + step + count) % count);
  };

  const goTo = (next: number) => {
    if (next === index) return;
    setDirection(next > index ? 1 : -1);
    setIndex(next);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      paginate(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      paginate(1);
    }
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse") return;
    swipeRef.current = { x: event.clientX, y: event.clientY };
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const start = swipeRef.current;
    swipeRef.current = null;
    if (!start) return;
    const deltaX = event.clientX - start.x;
    const deltaY = event.clientY - start.y;
    if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
      paginate(deltaX < 0 ? 1 : -1);
    }
  };

  // biome-ignore lint/correctness/useExhaustiveDependencies: index is required to scroll the newly active tab into view
  useEffect(() => {
    const container = tabsRef.current;
    const active = activeTabRef.current;
    if (!container || !active) return;
    const target =
      active.offsetLeft - (container.clientWidth - active.clientWidth) / 2;
    container.scrollTo({
      left: Math.max(0, target),
      behavior: enabled ? "smooth" : "auto",
    });
  }, [index, enabled]);

  const labels = t.projects.carousel;
  const years = items.map((item) => item.year);
  const yearRange = `${Math.min(...years)}—${Math.max(...years)}`;

  return (
    <section id="projects" className="section section--line projects">
      <span className="projects__vertical" aria-hidden="true">
        {"// "}
        {labels.vertical} — {yearRange}
      </span>

      <div className="shell">
        <SectionLabel
          index={t.sections.projects.index}
          label={t.sections.projects.label}
        />

        <div className="section-head">
          <h2 className="section-head__title reveal">
            {t.projects.title}
            <span className="projects__count" aria-hidden="true">
              {String(count).padStart(2, "0")}
            </span>
          </h2>
          <p className="section-head__desc reveal">{t.projects.description}</p>
        </div>

        <section
          className="project-carousel"
          aria-roledescription="carousel"
          aria-label={labels.regionLabel}
          onKeyDown={handleKeyDown}
        >
          <div
            className="project-stage"
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={() => {
              swipeRef.current = null;
            }}
          >
            <AnimatePresence initial={false} custom={direction}>
              {items.map((item, itemIndex) => {
                if (itemIndex !== index) return null;
                const online = Boolean(item.url);
                const current = itemIndex + 1;
                const paddedCurrent = String(current).padStart(2, "0");
                const paddedTotal = String(count).padStart(2, "0");
                const titleId = `project-title-${itemIndex}`;
                return (
                  <m.article
                    key={item.name}
                    custom={direction}
                    variants={slideVariants}
                    initial={enabled ? "enter" : false}
                    animate="center"
                    exit="exit"
                    transition={
                      enabled
                        ? { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
                        : { duration: 0 }
                    }
                    className="project-card"
                    role="group"
                    aria-roledescription="slide"
                    aria-labelledby={titleId}
                    style={{ gridArea: "1 / 1" }}
                  >
                    <div className="project-card__media">
                      <Image
                        src={PROJECT_IMAGES[itemIndex]}
                        alt={`${item.name} — ${labels.previewAlt}`}
                        fill
                        placeholder="blur"
                        sizes="(max-width: 900px) 92vw, (max-width: 1280px) 56vw, 720px"
                        quality={82}
                        className="project-card__img"
                      />
                      <span
                        className="project-card__media-shade"
                        aria-hidden="true"
                      />
                      <div className="project-card__media-top">
                        <span className="project-card__year">{item.year}</span>
                        <span className="project-card__status">
                          <i
                            className={`status-dot ${online ? "" : "status-dot--muted"}`}
                            aria-hidden="true"
                          />
                          {online
                            ? t.projects.status.online
                            : t.projects.status.offline}
                        </span>
                      </div>
                      <span className="project-card__stamp" aria-hidden="true">
                        {"// "}
                        {paddedCurrent} / {paddedTotal}
                      </span>
                    </div>

                    <div className="project-card__body">
                      <div className="project-card__meta">
                        <span className="project-card__kicker">
                          <PixelStar className="pixel-star" />
                          {labels.kicker}
                        </span>
                        <span
                          className="project-card__counter"
                          aria-hidden="true"
                        >
                          {paddedCurrent}
                          <i>/</i>
                          {paddedTotal}
                        </span>
                      </div>

                      <h3 id={titleId} className="project-card__title">
                        {item.name}
                      </h3>
                      <p className="project-card__desc">{item.description}</p>

                      <div className="project-card__footer">
                        {item.url ? (
                          <a
                            className="btn btn--primary btn--sm"
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${t.projects.buttons.visit} ${item.name} — ${t.common.opensInNewTab}`}
                          >
                            {t.projects.buttons.visit}
                            <span className="btn__icon" aria-hidden="true">
                              <ArrowUpRight size={16} />
                            </span>
                          </a>
                        ) : (
                          <span
                            className="btn btn--disabled btn--sm"
                            aria-disabled="true"
                          >
                            {t.projects.buttons.offline}
                          </span>
                        )}
                        <span className="project-card__hint">
                          {labels.hint}
                        </span>
                      </div>
                    </div>
                  </m.article>
                );
              })}
            </AnimatePresence>
          </div>

          <div className="project-controls">
            <button
              type="button"
              className="icon-btn"
              onClick={() => paginate(-1)}
              aria-label={labels.previous}
            >
              <ArrowLeft size={18} strokeWidth={1.8} />
            </button>

            <div className="project-tabs" ref={tabsRef}>
              {items.map((item, itemIndex) => {
                const active = itemIndex === index;
                return (
                  <button
                    key={item.name}
                    ref={active ? activeTabRef : undefined}
                    type="button"
                    className={`project-tab ${active ? "is-active" : ""}`}
                    onClick={() => goTo(itemIndex)}
                    aria-pressed={active}
                  >
                    <span className="project-tab__num">
                      {String(itemIndex + 1).padStart(2, "0")}
                    </span>
                    <span className="project-tab__name">{item.name}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className="icon-btn"
              onClick={() => paginate(1)}
              aria-label={labels.next}
            >
              <ArrowRight size={18} strokeWidth={1.8} />
            </button>
          </div>

          <p className="sr-only" aria-live="polite">
            {`${interpolate(labels.announce, {
              current: index + 1,
              total: count,
            })}: ${items[index].name}`}
          </p>
        </section>
      </div>
    </section>
  );
}
