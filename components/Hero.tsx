import { ArrowUpRight, Download } from "lucide-react";
import { CV_PATH, SOCIAL_LABELS } from "@/lib/site";
import type { Translations } from "@/locales";
import { SocialIcon } from "./icons/BrandIcons";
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

  return (
    <section id="home" className="hero">
      <div className="shell hero__inner">
        <div className="hero__layout">
          <div className="hero__content">
            <div
              className="hero__topline intro-fade"
              style={{ "--delay": "20ms" } as React.CSSProperties}
            >
              <p className="hero__intro">{t.hero.overTitle}</p>
              <p className="hero__availability">
                <span className="status-dot" aria-hidden="true" />
                {t.brand.availability}
              </p>
            </div>

            <h1 className="hero__title">
              <span className="hero__title-row hero__title-row--kicker line-mask">
                <span className="line-inner">{t.hero.title.partOne}</span>
              </span>
              <span className="hero__title-row hero__title-row--display line-mask">
                <span className="line-inner">{t.hero.title.highlight}</span>
              </span>
              <span className="hero__title-row hero__title-row--sub line-mask">
                <span className="line-inner">{t.hero.title.partTwo}</span>
              </span>
            </h1>

            <div className="hero__bottom">
              <p
                className="hero__desc intro-rise"
                style={{ "--delay": "110ms" } as React.CSSProperties}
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
                style={{ "--delay": "200ms" } as React.CSSProperties}
              >
                <div className="hero__buttons">
                  <a className="btn btn--primary" href="#contact">
                    {t.hero.buttons.primary}
                    <ArrowUpRight size={17} aria-hidden="true" />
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
                          className="text-link"
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${name} — ${t.common.opensInNewTab}`}
                        >
                          <SocialIcon
                            icon={item.icon}
                            className="text-link__icon"
                          />
                          <span>{name}</span>
                          <ArrowUpRight
                            size={13}
                            aria-hidden="true"
                            className="text-link__arrow"
                          />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            <a
              className="hero__scroll intro-fade"
              href="#about"
              style={{ "--delay": "300ms" } as React.CSSProperties}
            >
              <span>{t.hero.scroll}</span>
              <span className="hero__scroll-line" aria-hidden="true" />
            </a>
          </div>

          <HeroPrismScene className="hero__scene intro-fade" />
        </div>
      </div>
    </section>
  );
}
