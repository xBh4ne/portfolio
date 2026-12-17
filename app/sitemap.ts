import type { MetadataRoute } from "next";
import { LEGAL_SLUGS } from "@/lib/legal";
import { SITE_URL } from "@/lib/site";
import { LANGS } from "@/locales";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const languages = {
    it: `${SITE_URL}/it`,
    en: `${SITE_URL}/en`,
    "x-default": `${SITE_URL}/it`,
  };

  const homePages = LANGS.map((lang) => ({
    url: `${SITE_URL}/${lang}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 1,
    alternates: { languages },
  }));

  const legalPages = LEGAL_SLUGS.flatMap((slug) => {
    const alternates = {
      it: `${SITE_URL}/it/${slug}`,
      en: `${SITE_URL}/en/${slug}`,
      "x-default": `${SITE_URL}/it/${slug}`,
    };
    return LANGS.map((lang) => ({
      url: `${SITE_URL}/${lang}/${slug}`,
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.3,
      alternates: { languages: alternates },
    }));
  });

  return [...homePages, ...legalPages];
}
