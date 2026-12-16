import { ArrowUp, ArrowUpRight } from "lucide-react";
import { SOCIAL_LABELS } from "@/lib/site";
import type { Translations } from "@/locales";
import { SocialIcon } from "./icons/BrandIcons";
import { PixelMark } from "./icons/PixelMark";

export default function SiteFooter({ t }: { t: Translations }) {
  return (
    <footer id="site-footer" className="site-footer">
      <div className="shell">
        <div className="footer__top">
          <a href="#home" className="brand" aria-label={t.navbar.logo}>
            <span className="brand__mark" aria-hidden="true">
              <PixelMark className="brand__pixel" />
            </span>
            <span className="brand__name">{t.navbar.logo}</span>
          </a>

          <nav className="footer__nav" aria-label={t.common.footerNavLabel}>
            <ul>
              {t.navbar.menu.voices.map((voice) => (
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
                    <span>{name}</span>
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="footer__wordmark" aria-hidden="true">
          {t.footer.wordmark}
        </div>

        <div className="footer__bottom">
          <p>{t.footer.copyright}</p>
          <p className="footer__meta">
            <span>{t.brand.role}</span>
            <span>{t.brand.location}</span>
          </p>
          <a className="footer__top-link" href="#home">
            {t.common.backToTop}
            <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
