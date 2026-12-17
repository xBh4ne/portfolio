import { MapPin } from "lucide-react";
import Image from "next/image";
import portrait from "@/app/assets/images/portrait.webp";
import type { Translations } from "@/locales";
import AnimatedHeading from "./AnimatedHeading";

function splitTitle(title: string): [string, string] {
  const splitAt = title.indexOf(". ");
  if (splitAt === -1) return [title, ""];
  return [title.slice(0, splitAt + 1), title.slice(splitAt + 2)];
}

export default function About({ t }: { t: Translations }) {
  const [titleFirst, titleSecond] = splitTitle(t.about.title);

  return (
    <section id="about" className="section about">
      <div className="shell">
        <div className="about__grid">
          <div className="about__copy">
            <AnimatedHeading
              className="about__title"
              lines={[
                { text: titleFirst },
                ...(titleSecond
                  ? [{ text: titleSecond, className: "italic-accent" }]
                  : []),
              ]}
            />

            <p className="about__subtitle reveal-blur">{t.about.subtitle}</p>
            {t.about.description.map((paragraph) => (
              <p className="about__desc reveal-up" key={paragraph.slice(0, 32)}>
                {paragraph}
              </p>
            ))}
          </div>

          <div className="about__visual reveal-scale">
            <div className="portrait-orbit" aria-hidden="true">
              <span className="portrait-orbit__dot" />
            </div>
            <figure className="portrait">
              <div className="portrait__frame reveal-clip">
                <img
                  src={portrait.src}
                  alt=""
                  aria-hidden="true"
                  className="portrait__occluder"
                />
                <Image
                  src={portrait}
                  alt={t.about.portraitAlt}
                  className="portrait__img"
                  placeholder="blur"
                  sizes="(max-width: 900px) 88vw, (max-width: 1200px) 42vw, 540px"
                  quality={84}
                />
              </div>
              <figcaption className="portrait__caption">
                <MapPin size={14} aria-hidden="true" />
                {t.brand.location}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
