import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import LegalPage from "@/components/LegalPage";
import {
  getLegalContent,
  isLegalSlug,
  LEGAL_SLUGS,
  type LegalSlug,
} from "@/lib/legal";
import { getDictionary, isLang, LANGS, type Lang } from "@/locales";

export const dynamicParams = false;

type LegalRouteProps = {
  params: Promise<{ lang: string; legal: string }>;
};

export function generateStaticParams() {
  return LANGS.flatMap((lang) => LEGAL_SLUGS.map((legal) => ({ lang, legal })));
}

const getParams = cache(async (params: LegalRouteProps["params"]) => {
  const { lang, legal } = await params;
  if (!isLang(lang) || !isLegalSlug(legal)) notFound();
  return { lang: lang as Lang, legal: legal as LegalSlug };
});

export async function generateMetadata({
  params,
}: LegalRouteProps): Promise<Metadata> {
  const { lang, legal } = await getParams(params);
  const content = getLegalContent(lang, legal);
  const otherLang = lang === "it" ? "en" : "it";

  return {
    title: `${content.title} | Jason Bini`,
    description: content.description,
    alternates: {
      canonical: `/${lang}/${legal}`,
      languages: {
        it: `/it/${legal}`,
        en: `/en/${legal}`,
        "x-default": `/it/${legal}`,
      },
    },
    openGraph: {
      type: "article",
      url: `/${lang}/${legal}`,
      siteName: "Jason Bini Portfolio",
      title: `${content.title} | Jason Bini`,
      description: content.description,
      locale: lang === "it" ? "it_IT" : "en_US",
      alternateLocale: [otherLang === "it" ? "it_IT" : "en_US"],
    },
  };
}

export default async function LegalRoute({ params }: LegalRouteProps) {
  const { lang, legal } = await getParams(params);
  const t = getDictionary(lang);
  const content = getLegalContent(lang, legal);

  return (
    <LegalPage
      lang={lang}
      content={content}
      common={t.common}
      footer={t.footer}
    />
  );
}
