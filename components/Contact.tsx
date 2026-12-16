import { ArrowUpRight, Download } from "lucide-react";
import { CV_PATH, SOCIAL_LABELS } from "@/lib/site";
import type { Translations } from "@/locales";
import ContactForm from "./ContactForm";
import { SocialIcon } from "./icons/BrandIcons";

function splitLastWord(title: string): [string, string] {
  const words = title.trim().split(/\s+/);
  const last = words.pop() ?? title;
  return [words.join(" "), last];
}

export default function Contact({ t }: { t: Translations }) {
  const [titleFirst, titleLast] = splitLastWord(t.contactMe.title);
  const [emailContact, phoneContact, locationContact] = t.contactMe.contacts;

  return (
    <section id="contact" className="section contact">
      <div className="shell">
        <div className="contact__grid">
          <div className="contact__info">
            <h2 className="contact__title">
              <span className="line-mask">
                <span className="line-inner reveal-left">{titleFirst}</span>
              </span>
              <span className="line-mask">
                <span className="line-inner italic-accent reveal-right">
                  {titleLast}
                </span>
              </span>
            </h2>

            <dl className="contact-details reveal-up">
              {emailContact ? (
                <div className="contact-detail">
                  <dt className="contact-detail__label">
                    {emailContact.label}
                  </dt>
                  <dd className="contact-detail__value">
                    <a
                      className="contact-detail__link"
                      href={`mailto:${emailContact.info}`}
                    >
                      {emailContact.info}
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  </dd>
                </div>
              ) : null}
              {phoneContact ? (
                <div className="contact-detail">
                  <dt className="contact-detail__label">
                    {phoneContact.label}
                  </dt>
                  <dd className="contact-detail__value">
                    <a
                      className="contact-detail__link"
                      href={`tel:${phoneContact.info.replace(/[^\d+]/g, "")}`}
                    >
                      {phoneContact.info}
                    </a>
                  </dd>
                </div>
              ) : null}
              {locationContact ? (
                <div className="contact-detail">
                  <dt className="contact-detail__label">
                    {locationContact.label}
                  </dt>
                  <dd className="contact-detail__value">
                    {locationContact.info}
                  </dd>
                </div>
              ) : null}
            </dl>

            <div className="contact__social reveal-left">
              <p className="contact__social-label">
                {t.contactMe.social.label}
              </p>
              <ul className="contact-links">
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

            <div className="contact__actions reveal-right">
              <a
                className="btn btn--ghost"
                href={CV_PATH}
                download="Jason-Bini-CV"
              >
                {t.contactMe.downloadCv}
                <Download size={16} aria-hidden="true" />
              </a>
              <p className="contact__availability">
                <span className="status-dot" aria-hidden="true" />
                {t.brand.availability}
              </p>
            </div>
          </div>

          <div className="contact__form-wrap reveal-scale">
            <div className="contact-form-card">
              <ContactForm form={t.contactMe.form} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
