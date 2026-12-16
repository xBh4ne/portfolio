import { notFound } from "next/navigation";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import SectionRail from "@/components/SectionRail";
import Services from "@/components/Services";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import StatsBand from "@/components/StatsBand";
import TechStack from "@/components/TechStack";
import Ticker from "@/components/Ticker";
import { getDictionary, isLang } from "@/locales";

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = getDictionary(lang);
  const railVoices = t.navbar.menu.voices.filter(
    (voice) => voice.id !== "home",
  );

  return (
    <>
      <SiteHeader
        lang={lang}
        navbar={t.navbar}
        common={t.common}
        brand={t.brand}
        cta={t.hero.buttons.primary}
        email={t.contactMe.form.submit.email}
        social={t.contactMe.social}
      />
      <SectionRail voices={railVoices} ariaLabel={t.navbar.menu.dialogLabel} />
      <main id="main-content">
        <Hero t={t} />
        <StatsBand t={t} />
        <About t={t} />
        <Ticker items={t.ticker.items} />
        <Services t={t} />
        <TechStack t={t} />
        <Ticker items={[...t.ticker.items].reverse()} reverse />
        <ProjectsShowcase t={t} />
        <Contact t={t} />
      </main>
      <SiteFooter t={t} />
    </>
  );
}
