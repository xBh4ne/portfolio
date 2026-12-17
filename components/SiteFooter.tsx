import { ArrowUp } from "lucide-react";
import { SOCIAL_LABELS } from "@/lib/site";
import type { Translations } from "@/locales";
import { SocialIcon } from "./icons/BrandIcons";
import { PixelMark } from "./icons/PixelMark";

const FOOTER_NAV_IDS = new Set(["about", "services", "projects", "contact"]);

function AnimatedWordmark({ text }: { text: string }) {
  const words = text.split(" ");
  let letterIndex = 0;

  return words.map((word) => {
    const wordStart = letterIndex;

    return (
      <span className="footer__word" key={`${word}-${wordStart}`}>
        {Array.from(word).map((char) => {
          const index = letterIndex;
          letterIndex += 1;
          return (
            <span
              className="footer__letter"
              key={`${char}-${index}`}
              style={{ "--i": index } as React.CSSProperties}
            >
              {char}
            </span>
          );
        })}
      </span>
    );
  });
}

export default function SiteFooter({ t }: { t: Translations }) {
  const footerVoices = t.navbar.menu.voices.filter((voice) =>
    FOOTER_NAV_IDS.has(voice.id),
  );

  return (
    <footer id="site-footer" className="site-footer">
      <div className="shell">
        <div className="footer__top reveal-up">
          <a href="#home" className="brand" aria-label={t.navbar.logo}>
            <span className="brand__mark" aria-hidden="true">
              <PixelMark className="brand__pixel" />
            </span>
            <span className="brand__name">{t.navbar.logo}</span>
          </a>

          <nav className="footer__nav" aria-label={t.common.footerNavLabel}>
            <ul>
              {footerVoices.map((voice) => (
                <li key={voice.id}>
                  <a href={`#${voice.id}`}>{voice.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="footer__socials">
            {t.contactMe.social.items.map((item) => {
              const name = SOCIAL_LABELS[item.icon] ?? item.icon;
              return (
                <li key={item.icon}>
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${name} — ${t.common.opensInNewTab}`}
                  >
                    <SocialIcon icon={item.icon} />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="footer__wordmark reveal-scale" aria-hidden="true">
          <AnimatedWordmark text={t.footer.wordmark} />
        </div>

        <div className="footer__bottom reveal-up">
          <p>{t.footer.copyright}</p>
          <a className="footer__top-link" href="#home">
            {t.common.backToTop}
            <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
