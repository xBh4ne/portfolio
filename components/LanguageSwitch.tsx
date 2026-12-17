import Link from "next/link";
import type { Lang } from "@/locales";

const LOCALE_NAMES: Record<Lang, string> = {
  it: "Italiano",
  en: "English",
};

export default function LanguageSwitch({
  lang,
  label,
  className = "",
}: {
  lang: Lang;
  label: string;
  className?: string;
}) {
  const next: Lang = lang === "it" ? "en" : "it";

  return (
    <Link
      href={`/${next}`}
      hrefLang={next}
      lang={next}
      className={`lang-switch ${className}`}
      aria-label={`${label}: ${LOCALE_NAMES[next]}`}
    >
      {next.toUpperCase()}
    </Link>
  );
}
