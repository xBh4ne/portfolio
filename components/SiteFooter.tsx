import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { SOCIAL_LABELS } from "@/lib/site";
import type { Lang, Translations } from "@/locales";
import AnimatedWordmark from "./AnimatedWordmark";
import CookiePreferencesButton from "./CookiePreferencesButton";
import { SocialIcon } from "./icons/BrandIcons";
import { PixelMark } from "./icons/PixelMark";

const FOOTER_NAV_IDS = new Set(["about", "services", "projects", "contact"]);

export default function SiteFooter({
  lang,
  t,
}: {
  lang: Lang;
  t: Translations;
}) {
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

        <AnimatedWordmark text={t.footer.wordmark} />

        <div className="footer__bottom reveal-up">
          <p>{t.footer.copyright}</p>
          <nav className="footer__legal" aria-label={t.footer.legalNavLabel}>
            <ul>
              <li>
                <Link href={`/${lang}/privacy`}>{t.footer.privacy}</Link>
              </li>
              <li>
                <Link href={`/${lang}/cookies`}>{t.footer.cookies}</Link>
              </li>
              <li>
                <Link href={`/${lang}/accessibility`}>
                  {t.footer.accessibility}
                </Link>
              </li>
              <li>
                <CookiePreferencesButton label={t.footer.cookiePreferences} />
              </li>
            </ul>
          </nav>
          <a className="footer__top-link" href="#home">
            {t.common.backToTop}
            <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
