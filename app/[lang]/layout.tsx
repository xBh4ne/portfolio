import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import BackgroundDots from "@/components/BackgroundDots";
import CookieBanner from "@/components/CookieBanner";
import CustomCursor from "@/components/CustomCursor";
import MotionProvider from "@/components/motion/MotionProvider";
import PixelBurst from "@/components/PixelBurst";
import RevealController from "@/components/RevealController";
import ScrollCinematics from "@/components/ScrollCinematics";
import ScrollProgress from "@/components/ScrollProgress";
import SitePreloader from "@/components/SitePreloader";
import SmoothScroll from "@/components/SmoothScroll";
import { COOKIE_INIT_SCRIPT } from "@/lib/cookie-script";
import { fontVariables } from "@/lib/fonts";
import { MOTION_INIT_SCRIPT } from "@/lib/motion-script";
import { PRELOADER_INIT_SCRIPT } from "@/lib/preloader-script";
import { PROJECTS_VIEW_INIT_SCRIPT } from "@/lib/projects-view";
import {
  GITHUB_URL,
  LINKEDIN_URL,
  OG_IMAGES,
  SITE_EMAIL,
  SITE_URL,
} from "@/lib/site";
import { getDictionary, isLang, LANGS } from "@/locales";

export const dynamicParams = false;

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = getDictionary(lang);
  const otherLocale = lang === "it" ? "en_US" : "it_IT";
  const keywords =
    lang === "it"
      ? [
          "Jason Bini",
          "Fullstack Developer",
          "sviluppatore fullstack",
          "portfolio",
          "React",
          "Next.js",
          "TypeScript",
          "Java",
          "Spring Boot",
          "PHP",
          "Symfony",
          "PostgreSQL",
        ]
      : [
          "Jason Bini",
          "Fullstack Developer",
          "portfolio",
          "React",
          "Next.js",
          "TypeScript",
          "Java",
          "Spring Boot",
          "PHP",
          "Symfony",
          "PostgreSQL",
        ];

  return {
    metadataBase: new URL(SITE_URL),
    title: t.meta.title,
    description: t.meta.description,
    applicationName: "Jason Bini Portfolio",
    authors: [{ name: "Jason Bini", url: SITE_URL }],
    creator: "Jason Bini",
    publisher: "Jason Bini",
    keywords,
    category: "technology",
    alternates: {
      canonical: `/${lang}`,
      languages: {
        it: "/it",
        en: "/en",
        "x-default": "/it",
      },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/favicon.svg", type: "image/svg+xml" },
      ],
      shortcut: "/favicon.ico",
      apple: [
        {
          url: "/apple-touch-icon.png",
          sizes: "180x180",
          type: "image/png",
        },
      ],
    },
    manifest: "/manifest.webmanifest",
    openGraph: {
      type: "website",
      url: `/${lang}`,
      siteName: "Jason Bini Portfolio",
      title: t.meta.title,
      description: t.meta.description,
      locale: t.meta.locale,
      alternateLocale: [otherLocale],
      images: [
        {
          url: OG_IMAGES[lang],
          width: 1200,
          height: 630,
          alt: t.meta.ogAlt,
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.title,
      description: t.meta.description,
      images: [OG_IMAGES[lang]],
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark",
  themeColor: "#0b0b0c",
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = getDictionary(lang);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Jason Bini Portfolio",
        inLanguage: ["it", "en"],
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Jason Bini",
        url: SITE_URL,
        image: `${SITE_URL}/images/jason-bini.webp`,
        jobTitle: t.brand.role,
        description: t.meta.description,
        email: `mailto:${SITE_EMAIL}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Tolentino",
          addressRegion: "MC",
          addressCountry: "IT",
        },
        sameAs: [GITHUB_URL, LINKEDIN_URL],
        knowsAbout: [
          "React",
          "Next.js",
          "TypeScript",
          "Tailwind CSS",
          "Node.js",
          "Java",
          "Spring Boot",
          "PHP",
          "Symfony",
          "C#",
          "ASP.NET Core",
          "PostgreSQL",
          "MySQL",
          "REST APIs",
          "Docker",
          "Web Performance",
          "SEO",
        ],
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/${lang}#webpage`,
        url: `${SITE_URL}/${lang}`,
        name: t.meta.title,
        description: t.meta.description,
        inLanguage: lang,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        primaryImageOfPage: `${SITE_URL}${OG_IMAGES[lang]}`,
        mainEntity: { "@id": `${SITE_URL}/#person` },
      },
    ],
  };

  return (
    <html lang={lang} className={fontVariables} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: PRELOADER_INIT_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: MOTION_INIT_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: COOKIE_INIT_SCRIPT }} />
        <script
          dangerouslySetInnerHTML={{ __html: PROJECTS_VIEW_INIT_SCRIPT }}
        />
        <SitePreloader label={t.common.loading} />
        <a className="skip-link" href="#main-content">
          {t.common.skipToContent}
        </a>
        <MotionProvider>
          <SmoothScroll />
          <BackgroundDots />
          <RevealController />
          <ScrollCinematics />
          <ScrollProgress />
          <CustomCursor />
          <PixelBurst />
          <CookieBanner lang={lang} labels={t.cookies.banner} />
          {children}
        </MotionProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
