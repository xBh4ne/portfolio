"use client";

import { useState } from "react";
import {
  STACK_GROUPS,
  STACK_LABELS,
  type StackGroup,
  type StackKey,
} from "@/lib/site";
import type { Translations } from "@/locales";
import AnimatedHeading from "./AnimatedHeading";
import AnimatedText from "./AnimatedText";
import TechIcon from "./icons/TechIcons";

const GROUP_ORDER: readonly StackGroup[] = ["frontend", "backend", "workflow"];
const ALL_STACKS: readonly StackKey[] = GROUP_ORDER.flatMap(
  (group) => STACK_GROUPS[group],
);

export default function TechStack({ t }: { t: Translations }) {
  const [selected, setSelected] = useState<StackKey>("react");
  const selectedIndex = ALL_STACKS.indexOf(selected);
  const selectedGroup =
    GROUP_ORDER.find((group) => STACK_GROUPS[group].includes(selected)) ??
    "frontend";

  const selectOnHover =
    (key: StackKey) => (event: React.PointerEvent<HTMLButtonElement>) => {
      if (event.pointerType === "mouse") setSelected(key);
    };

  return (
    <section id="stack" className="section stack">
      <div className="shell">
        <div className="section-head">
          <AnimatedHeading
            className="section-head__title"
            text={t.techStack.title}
            effect="float"
            order="center"
          />
          <AnimatedText
            className="section-head__desc"
            text={t.techStack.description}
          />
        </div>

        <div className="stack-console reveal-scale">
          <aside className="stack-inspector" aria-live="polite">
            <div className="stack-inspector__inner" key={selected}>
              <div className="stack-inspector__top">
                <span className="stack-inspector__index">
                  {String(selectedIndex + 1).padStart(2, "0")}
                  <i> / {String(ALL_STACKS.length).padStart(2, "0")}</i>
                </span>
                <span className="stack-inspector__category">
                  {t.techStack.categories[selectedGroup].label}
                </span>
              </div>

              <div className="stack-inspector__heading">
                <span className="stack-inspector__icon" aria-hidden="true">
                  <TechIcon name={selected} />
                </span>
                <h3 className="stack-inspector__name">
                  {STACK_LABELS[selected]}
                </h3>
              </div>
              <p className="stack-inspector__desc">
                {t.techStack.items[selected]}
              </p>

              <div
                className="stack-inspector__meter"
                aria-hidden="true"
                style={{
                  gridTemplateColumns: `repeat(${ALL_STACKS.length}, minmax(0, 1fr))`,
                }}
              >
                {ALL_STACKS.map((key, index) => (
                  <span
                    key={key}
                    className={index <= selectedIndex ? "is-filled" : undefined}
                  />
                ))}
              </div>
            </div>
          </aside>

          <div className="stack-map">
            {GROUP_ORDER.map((group) => (
              <div className="stack-group" key={group}>
                <div className="stack-group__head">
                  <h3 className="stack-group__title">
                    {t.techStack.categories[group].label}
                  </h3>
                  <span className="stack-group__count" aria-hidden="true">
                    {String(STACK_GROUPS[group].length).padStart(2, "0")}
                  </span>
                </div>

                <ul className="stack-list">
                  {STACK_GROUPS[group].map((key) => {
                    const active = key === selected;
                    const index = ALL_STACKS.indexOf(key) + 1;

                    return (
                      <li key={key}>
                        <button
                          type="button"
                          className={`stack-tile ${active ? "is-active" : ""}`}
                          aria-pressed={active}
                          onClick={() => setSelected(key)}
                          onPointerEnter={selectOnHover(key)}
                          onFocus={() => setSelected(key)}
                        >
                          <span className="stack-tile__num" aria-hidden="true">
                            {String(index).padStart(2, "0")}
                          </span>
                          <span className="stack-tile__icon" aria-hidden="true">
                            <TechIcon name={key} />
                          </span>
                          <span className="stack-tile__name">
                            {STACK_LABELS[key]}
                          </span>
                          <span className="stack-tile__desc">
                            {t.techStack.items[key]}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
