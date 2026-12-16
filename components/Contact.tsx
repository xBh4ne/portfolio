import { ArrowUpRight, Download } from "lucide-react";
import { CV_PATH, SOCIAL_LABELS } from "@/lib/site";
import type { Translations } from "@/locales";
import ContactForm from "./ContactForm";
import { SocialIcon } from "./icons/BrandIcons";
import { PixelStar } from "./icons/PixelMark";
import SectionLabel from "./SectionLabel";

function splitLastWord(title: string): [string, string] {
  const words = title.trim().split(/\s+/);
  const last = words.pop() ?? title;
  return [words.join(" "), last];
}

export default function Contact({ t }: { t: Translations }) {
  const [titleFirst, titleLast] = splitLastWord(t.contactMe.title);
  const [emailContact, phoneContact, locationContact] = t.contactMe.contacts;

  return (
    <section id="contact" className="section section--line contact">
      <div className="shell">
        <SectionLabel
          index={t.sections.contact.index}
          label={t.sections.contact.label}
        />

        <div className="contact__grid">
          <div className="contact__info">
            <h2 className="contact__title">
              <span className="line-mask">
                <span className="line-inner reveal">{titleFirst}</span>
              </span>
              <span className="line-mask">
                <span className="line-inner serif-accent reveal">
                  {titleLast}
                </span>
              </span>
            </h2>

            <div className="contact-details reveal">
              {emailContact ? (
                <div className="contact-detail">
                  <span className="contact-detail__label">
                    {emailContact.label}
                  </span>
                  <a
                    className="contact-detail__value contact-detail__link"
                    href={`mailto:${emailContact.info}`}
                  >
                    {emailContact.info}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              ) : null}
              {phoneContact ? (
                <div className="contact-detail">
                  <span className="contact-detail__label">
                    {phoneContact.label}
                  </span>
                  <a
                    className="contact-detail__value contact-detail__link"
                    href={`tel:${phoneContact.info.replace(/[^\d+]/g, "")}`}
                  >
                    {phoneContact.info}
                  </a>
                </div>
              ) : null}
              {locationContact ? (
                <div className="contact-detail">
                  <span className="contact-detail__label">
                    {locationContact.label}
                  </span>
                  <span className="contact-detail__value">
                    {locationContact.info}
                  </span>
                </div>
              ) : null}
            </div>

            <div className="contact__social reveal">
              <p className="contact__social-label">
                <PixelStar className="pixel-star" />
                {t.contactMe.social.label}
              </p>
              <ul className="social-list">
                {t.contactMe.social.items.map((item) => {
                  const name = SOCIAL_LABELS[item.icon] ?? item.icon;
                  return (
                    <li key={item.icon}>
                      <a
                        className="social-pill"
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
                          size={14}
                          aria-hidden="true"
                          className="social-pill__arrow"
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="contact__actions reveal">
              <a
                className="btn btn--ghost"
                href={CV_PATH}
                download="Jason-Bini-CV"
              >
                {t.contactMe.downloadCv}
                <Download size={16} aria-hidden="true" />
              </a>
              <p className="status-pill contact__status">
                <span className="status-dot" aria-hidden="true" />
                {t.brand.availability}
              </p>
            </div>
          </div>

          <div className="contact__form-wrap reveal-soft">
            <div className="contact-form-card">
              <p className="contact-form-card__eyebrow">
                <PixelStar className="pixel-star" />
                {"// "}
                {emailContact?.label ?? "Email"}
              </p>
              <ContactForm form={t.contactMe.form} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
