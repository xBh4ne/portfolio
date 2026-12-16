import Link from "next/link";
import { LANGS, type Lang } from "@/locales";

export default function LanguageSwitch({
  lang,
  label,
  className = "",
}: {
  lang: Lang;
  label: string;
  className?: string;
}) {
  return (
    <nav className={`lang-switch ${className}`} aria-label={label}>
      {LANGS.map((code) => {
        const active = code === lang;
        return (
          <Link
            key={code}
            href={`/${code}`}
            hrefLang={code}
            lang={code}
            aria-current={active ? "page" : undefined}
            className={`lang-switch__item ${active ? "is-active" : ""}`}
          >
            {code.toUpperCase()}
          </Link>
        );
      })}
    </nav>
  );
}
