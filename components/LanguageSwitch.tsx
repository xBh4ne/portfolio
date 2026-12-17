import Link from "next/link";
import type { Lang } from "@/locales";

const LOCALE_NAMES: Record<Lang, string> = {
  it: "Italiano",
  en: "English",
};

export default function LanguageSwitch({
  lang,
  label,
  path = "",
  className = "",
}: {
  lang: Lang;
  label: string;
  path?: string;
  className?: string;
}) {
  const next: Lang = lang === "it" ? "en" : "it";

  return (
    <Link
      href={`/${next}${path}`}
      hrefLang={next}
      lang={lang}
      className={`lang-switch ${className}`}
      aria-label={`${lang.toUpperCase()} — ${label}: ${LOCALE_NAMES[next]}`}
    >
      {lang.toUpperCase()}
    </Link>
  );
}
