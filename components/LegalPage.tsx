import Link from "next/link";
import { LEGAL_LINKS, LEGAL_SLUGS, type LegalPageContent } from "@/lib/legal";
import type { Lang, Translations } from "@/locales";
import { PixelMark } from "./icons/PixelMark";
import LanguageSwitch from "./LanguageSwitch";

type LegalPageProps = {
  lang: Lang;
  content: LegalPageContent;
  common: Translations["common"];
  footer: Translations["footer"];
};

export default function LegalPage({
  lang,
  content,
  common,
  footer,
}: LegalPageProps) {
  const otherPages = LEGAL_SLUGS.filter((slug) => slug !== content.slug);

  return (
    <>
      <header className="legal-header">
        <div className="shell legal-header__bar">
          <Link href={`/${lang}`} className="brand" aria-label="Jason Bini">
            <span className="brand__mark" aria-hidden="true">
              <PixelMark className="brand__pixel" />
            </span>
            <span className="brand__name">Jason Bini</span>
          </Link>
          <div className="legal-header__actions">
            <Link href={`/${lang}`} className="legal-back">
              {common.backToPortfolio}
            </Link>
            <LanguageSwitch
              lang={lang}
              label={common.languageLabel}
              path={`/${content.slug}`}
            />
          </div>
        </div>
      </header>

      <main id="main-content" className="legal-page" tabIndex={-1}>
        <article className="shell legal-page__inner">
          <p className="legal-page__eyebrow">{content.eyebrow}</p>
          <h1 className="legal-page__title">{content.title}</h1>
          <p className="legal-page__meta">
            {common.lastUpdated}:{" "}
            <time dateTime="2026-12-17">{content.updated}</time>
          </p>

          <div className="legal-page__intro">
            {content.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {content.sections.map((section) => (
            <section className="legal-section" key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.list ? (
                <ul>
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
              {section.table ? (
                <section
                  className="legal-table-wrap"
                  aria-label={section.table.caption}
                  tabIndex={0}
                >
                  <table>
                    <caption>{section.table.caption}</caption>
                    <thead>
                      <tr>
                        {section.table.head.map((cell) => (
                          <th key={cell} scope="col">
                            {cell}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.table.rows.map((row) => (
                        <tr key={row.join("|")}>
                          {row.map((cell) => (
                            <td key={cell}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </section>
              ) : null}
            </section>
          ))}

          <section className="legal-contact">
            <h2>{content.contact.heading}</h2>
            <p>{content.contact.text}</p>
          </section>

          <nav className="legal-related" aria-label={content.otherPagesLabel}>
            <p>{content.otherPagesLabel}</p>
            <ul>
              {otherPages.map((slug) => (
                <li key={slug}>
                  <Link href={`/${lang}/${LEGAL_LINKS[slug].path}`}>
                    {LEGAL_LINKS[slug][lang]}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={`/${lang}`}>{common.backToPortfolio}</Link>
              </li>
            </ul>
          </nav>
        </article>
      </main>

      <footer className="legal-footer">
        <div className="shell legal-footer__inner">
          <p>{footer.copyright}</p>
          <Link href={`/${lang}`}>{common.backToPortfolio}</Link>
        </div>
      </footer>
    </>
  );
}
