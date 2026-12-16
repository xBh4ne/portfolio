import { MapPin } from "lucide-react";
import Image from "next/image";
import portrait from "@/app/assets/images/portrait.webp";
import type { Translations } from "@/locales";
import { PixelStar } from "./icons/PixelMark";
import SectionLabel from "./SectionLabel";

function splitTitle(title: string): [string, string] {
  const splitAt = title.indexOf(". ");
  if (splitAt === -1) return [title, ""];
  return [title.slice(0, splitAt + 1), title.slice(splitAt + 2)];
}

export default function About({ t }: { t: Translations }) {
  const [titleFirst, titleSecond] = splitTitle(t.about.title);

  return (
    <section id="about" className="section section--line about">
      <div className="shell">
        <SectionLabel
          index={t.sections.about.index}
          label={t.sections.about.label}
        />

        <div className="about__grid">
          <div className="about__copy">
            <h2 className="about__title">
              <span className="line-mask">
                <span className="line-inner reveal">{titleFirst}</span>
              </span>
              {titleSecond ? (
                <span className="line-mask">
                  <span className="line-inner serif-accent reveal">
                    {titleSecond}
                  </span>
                </span>
              ) : null}
            </h2>

            <p className="about__subtitle reveal">{t.about.subtitle}</p>
            <p className="about__desc reveal">{t.about.description}</p>
          </div>

          <div className="about__visual reveal-soft">
            <div className="portrait-orbit" aria-hidden="true" />
            <div
              className="portrait-orbit portrait-orbit--inner"
              aria-hidden="true"
            />

            <figure className="portrait">
              <Image
                src={portrait}
                alt={t.about.portraitAlt}
                className="portrait__img"
                placeholder="blur"
                sizes="(max-width: 900px) 88vw, (max-width: 1200px) 42vw, 430px"
                quality={84}
              />
              <span className="portrait__shade" aria-hidden="true" />
              <figcaption className="portrait__tag">
                <MapPin size={13} aria-hidden="true" />
                {t.brand.location}
              </figcaption>
              <span className="portrait__code" aria-hidden="true">
                / 01
              </span>
            </figure>

            <div className="about__badge">
              <span className="about__badge-icon" aria-hidden="true">
                <PixelStar />
              </span>
              <span className="about__badge-copy">
                <strong>{t.brand.role}</strong>
                <span>
                  <i className="status-dot" aria-hidden="true" />
                  {t.brand.availability}
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
