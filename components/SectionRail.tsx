"use client";

import { useEffect, useState } from "react";

type RailVoice = {
  id: string;
  index: string;
  label: string;
};

export default function SectionRail({
  voices,
  ariaLabel,
}: {
  voices: RailVoice[];
  ariaLabel: string;
}) {
  const [active, setActive] = useState("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const sections = voices
      .map((voice) => document.getElementById(voice.id))
      .filter((section): section is HTMLElement => section !== null);
    if (sections.length === 0) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const marker = window.scrollY + window.innerHeight * 0.42;
      let current = "";
      for (const section of sections) {
        if (section.offsetTop <= marker) current = section.id;
      }
      setActive(current);
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      setVisible(window.scrollY > 140 && maxScroll - window.scrollY > 180);
    };

    const requestUpdate = () => {
      if (frame === 0) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate, { passive: true });

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, [voices]);

  return (
    <nav
      className={`section-rail ${visible ? "is-visible" : ""}`}
      aria-label={ariaLabel}
      inert={!visible}
    >
      <ul>
        {voices.map((voice) => {
          const isActive = active === voice.id;
          return (
            <li key={voice.id}>
              <a
                href={`#${voice.id}`}
                className={isActive ? "is-active" : ""}
                aria-current={isActive ? "location" : undefined}
              >
                <span className="section-rail__label">{voice.label}</span>
                <span className="section-rail__index">{voice.index}</span>
                <span className="section-rail__line" aria-hidden="true" />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
