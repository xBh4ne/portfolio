import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { LANGS } from "@/locales";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const languages = {
    it: `${SITE_URL}/it`,
    en: `${SITE_URL}/en`,
    "x-default": `${SITE_URL}/it`,
  };

  return LANGS.map((lang) => ({
    url: `${SITE_URL}/${lang}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 1,
    alternates: { languages },
  }));
}
