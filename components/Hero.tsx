import { ArrowUpRight, Download } from "lucide-react";
import { CV_PATH, SOCIAL_LABELS } from "@/lib/site";
import type { Translations } from "@/locales";
import HeroCanvas from "./HeroCanvas";
import { SocialIcon } from "./icons/BrandIcons";
import KineticTitle from "./KineticTitle";
import Magnetic from "./Magnetic";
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
      <HeroCanvas />
      <div className="shell hero__inner">
        <div className="hero__layout">
          <div className="hero__content">
            <div className="hero__topline">
              <p className="hero__intro enter-left">{t.hero.overTitle}</p>
              <p className="hero__availability enter-right">
                <span className="status-dot" aria-hidden="true" />
                {t.brand.availability}
              </p>
            </div>

            <KineticTitle
              partOne={t.hero.title.partOne}
              highlight={t.hero.title.highlight}
              partTwo={t.hero.title.partTwo}
            />

            <div className="hero__bottom">
              <p className="hero__desc enter-blur">
                <span className="hero__desc-lead">{lead}</span>
                {accent ? (
                  <>
                    {" "}
                    <span className="hero__desc-accent">{accent}</span>
                  </>
                ) : null}
              </p>

              <div className="hero__actions enter-right">
                <div className="hero__buttons">
                  <Magnetic>
                    <a className="btn btn--primary" href="#contact">
                      {t.hero.buttons.primary}
                      <ArrowUpRight size={17} aria-hidden="true" />
                    </a>
                  </Magnetic>
                  <Magnetic strength={6}>
                    <a
                      className="btn btn--ghost"
                      href={CV_PATH}
                      download="Jason-Bini-CV"
                    >
                      {t.hero.buttons.secondary}
                      <Download size={16} aria-hidden="true" />
                    </a>
                  </Magnetic>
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

            <a className="hero__scroll enter-up" href="#about">
              <span>{t.hero.scroll}</span>
              <span className="hero__scroll-line" aria-hidden="true" />
            </a>
          </div>

          <HeroPrismScene className="hero__scene scene-in" />
        </div>
      </div>
    </section>
  );
}
