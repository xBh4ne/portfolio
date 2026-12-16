import { ArrowDown, ArrowUpRight, Download, MapPin } from "lucide-react";
import { CV_PATH, SOCIAL_LABELS, STACK_LABELS } from "@/lib/site";
import type { Translations } from "@/locales";
import { SocialIcon } from "./icons/BrandIcons";
import { PixelStar } from "./icons/PixelMark";
import Marquee from "./Marquee";
import HeroPrismScene from "./PrismScene";

function splitDescription(description: string) {
  const splitAt = description.lastIndexOf(". ");
  if (splitAt === -1) return { lead: description, accent: "" };
  return {
    lead: description.slice(0, splitAt + 1),
    accent: description.slice(splitAt + 2),
  };
}

export default function Hero({ t }: { t: Translations }) {
  const { lead, accent } = splitDescription(t.hero.description);
  const marqueeItems = [
    t.hero.role,
    ...t.techStack.stacks.map((stack) => STACK_LABELS[stack] ?? stack),
  ];

  return (
    <section id="home" className="hero">
      <div className="hero__backdrop" aria-hidden="true">
        <div className="hero__glow" />
        <div className="hero__grid-lines" />
      </div>

      <div className="shell hero__inner">
        <div className="hero__layout">
          <div className="hero__content">
            <div
              className="hero__topline intro-fade"
              style={{ "--delay": "30ms" } as React.CSSProperties}
            >
              <span className="eyebrow">
                <PixelStar className="eyebrow__star" />
                {t.hero.overTitle}
              </span>
              <span className="status-pill">
                <span className="status-dot" aria-hidden="true" />
                {t.brand.availability}
              </span>
            </div>

            <h1 className="hero__title">
              <span className="hero__title-row hero__title-row--kicker line-mask">
                <span className="line-inner">{t.hero.title.partOne}</span>
              </span>
              <span className="hero__title-row hero__title-row--display line-mask">
                <span className="line-inner">
                  {t.hero.title.highlight}
                  <PixelStar className="hero__title-star" />
                </span>
              </span>
              <span className="hero__title-row hero__title-row--sub line-mask">
                <span className="line-inner">{t.hero.title.partTwo}</span>
              </span>
            </h1>

            <div className="hero__bottom">
              <p
                className="hero__desc intro-rise"
                style={{ "--delay": "270ms" } as React.CSSProperties}
              >
                <span className="hero__desc-lead">{lead}</span>
                {accent ? (
                  <>
                    {" "}
                    <span className="hero__desc-accent">{accent}</span>
                  </>
                ) : null}
              </p>

              <div
                className="hero__actions intro-rise"
                style={{ "--delay": "330ms" } as React.CSSProperties}
              >
                <div className="hero__buttons">
                  <a className="btn btn--primary" href="#contact">
                    {t.hero.buttons.primary}
                    <span className="btn__icon" aria-hidden="true">
                      <ArrowUpRight size={17} />
                    </span>
                  </a>
                  <a
                    className="btn btn--ghost"
                    href={CV_PATH}
                    download="Jason-Bini-CV"
                  >
                    {t.hero.buttons.secondary}
                    <Download size={16} aria-hidden="true" />
                  </a>
                </div>

                <ul
                  className="hero__socials"
                  aria-label={t.contactMe.social.label}
                >
                  {t.contactMe.social.items.map((item) => {
                    const name = SOCIAL_LABELS[item.icon] ?? item.icon;
                    return (
                      <li key={item.icon}>
                        <a
                          className="social-pill social-pill--sm"
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${name} — ${t.common.opensInNewTab}`}
                        >
                          <SocialIcon
                            icon={item.icon}
                            className="social-pill__icon"
                          />
                          <span>{name}</span>
                          <ArrowUpRight
                            size={13}
                            aria-hidden="true"
                            className="social-pill__arrow"
                          />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            <div
              className="hero__meta intro-fade"
              style={{ "--delay": "390ms" } as React.CSSProperties}
            >
              <span className="hero__meta-item">
                <MapPin size={13} aria-hidden="true" />
                {t.brand.location}
              </span>
              <span className="hero__meta-sep" aria-hidden="true">
                {"//"}
              </span>
              <span className="hero__meta-item">{t.brand.role}</span>
              <a className="hero__scroll" href="#about">
                <span className="hero__scroll-line" aria-hidden="true" />
                {t.hero.scroll}
                <ArrowDown size={13} aria-hidden="true" />
              </a>
            </div>
          </div>

          <HeroPrismScene className="hero__scene intro-fade" />
        </div>
      </div>

      <Marquee items={marqueeItems} />
    </section>
  );
}
