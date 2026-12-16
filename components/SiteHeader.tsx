"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useMotionPreference } from "@/lib/motion-preference";
import { SOCIAL_LABELS } from "@/lib/site";
import type { Lang, Translations } from "@/locales";
import { SocialIcon } from "./icons/BrandIcons";
import { PixelMark, PixelStar } from "./icons/PixelMark";
import LanguageSwitch from "./LanguageSwitch";
import MotionToggle from "./MotionToggle";

type SiteHeaderProps = {
  lang: Lang;
  navbar: Translations["navbar"];
  common: Translations["common"];
  brand: Translations["brand"];
  cta: string;
  email: string;
  social: Translations["contactMe"]["social"];
};

const listVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.055, delayChildren: 0.14 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function SiteHeader({
  lang,
  navbar,
  common,
  brand,
  cta,
  email,
  social,
}: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { enabled } = useMotionPreference();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const restoreFocusRef = useRef(true);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const main = document.getElementById("main-content");
    const footer = document.getElementById("site-footer");
    const previousOverflow = document.body.style.overflow;
    main?.setAttribute("inert", "");
    footer?.setAttribute("inert", "");
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 40);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        return;
      }
      if (event.key !== "Tab") return;
      const root = overlayRef.current;
      if (!root) return;
      const focusable = Array.from(
        root.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.getClientRects().length > 0);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || !root.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
      document.body.style.overflow = previousOverflow;
      if (restoreFocusRef.current) {
        triggerRef.current?.focus();
      }
      restoreFocusRef.current = true;
    };
  }, [menuOpen, closeMenu]);

  const handleNavigate = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    event.preventDefault();
    restoreFocusRef.current = false;
    setMenuOpen(false);

    window.requestAnimationFrame(() => {
      if (id === "home") {
        window.scrollTo({ top: 0, behavior: enabled ? "smooth" : "auto" });
        window.history.replaceState(null, "", window.location.pathname);
        return;
      }
      const target = document.getElementById(id);
      if (target) {
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
        target.scrollIntoView({
          behavior: enabled ? "smooth" : "auto",
          block: "start",
        });
      }
      window.history.replaceState(null, "", `#${id}`);
    });
  };

  const panelDuration = enabled ? 0.5 : 0;

  return (
    <>
      <header
        className={`site-header ${scrolled ? "site-header--scrolled" : ""} intro-fade`}
        style={{ "--delay": "60ms" } as React.CSSProperties}
      >
        <div className="shell">
          <div className="header-bar">
            <a href="#home" className="brand" aria-label={navbar.logo}>
              <span className="brand__mark" aria-hidden="true">
                <PixelMark className="brand__pixel" />
              </span>
              <span className="brand__name">{navbar.logo}</span>
            </a>

            <div className="header-actions">
              <MotionToggle labels={common.motion} className="header__motion" />
              <LanguageSwitch lang={lang} label={common.languageLabel} />
              <button
                ref={triggerRef}
                type="button"
                className="menu-trigger"
                onClick={() => setMenuOpen(true)}
                aria-haspopup="dialog"
                aria-expanded={menuOpen}
                aria-label={navbar.menu.label.open}
              >
                <span className="menu-trigger__label">
                  {navbar.menu.label.open}
                </span>
                <span className="menu-trigger__icon" aria-hidden="true">
                  <Menu size={17} strokeWidth={2} />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <m.div
            ref={overlayRef}
            key="menu"
            className="menu-overlay"
            role="dialog"
            aria-modal="true"
            aria-labelledby="menu-overlay-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: enabled ? 0.32 : 0, ease: "easeOut" }}
          >
            <h2 id="menu-overlay-title" className="sr-only">
              {navbar.menu.dialogLabel}
            </h2>
            <div className="menu-overlay__bg" aria-hidden="true" />

            <div className="menu-overlay__top">
              <div className="shell">
                <div className="menu-overlay__topbar">
                  {/* biome-ignore lint/a11y/useValidAnchor: click is intercepted to close the menu and scroll to the top */}
                  <a
                    href="#home"
                    className="brand"
                    onClick={(event) => handleNavigate(event, "home")}
                  >
                    <span className="brand__mark" aria-hidden="true">
                      <PixelMark className="brand__pixel" />
                    </span>
                    <span className="brand__name">{navbar.logo}</span>
                  </a>
                  <button
                    ref={closeRef}
                    type="button"
                    className="menu-trigger menu-trigger--close"
                    onClick={closeMenu}
                    aria-label={navbar.menu.label.close}
                  >
                    <span className="menu-trigger__label">
                      {navbar.menu.label.close}
                    </span>
                    <span className="menu-trigger__icon" aria-hidden="true">
                      <X size={18} strokeWidth={2} />
                    </span>
                  </button>
                </div>
              </div>
            </div>

            <div className="menu-overlay__scroll">
              <div className="shell menu-overlay__grid">
                <m.nav
                  className="menu-nav"
                  aria-label={navbar.menu.dialogLabel}
                  variants={listVariants}
                  initial={enabled ? "hidden" : false}
                  animate="visible"
                >
                  <ul className="menu-nav__list">
                    {navbar.menu.voices.map((voice) => (
                      <m.li
                        key={voice.id}
                        className="menu-nav__item"
                        variants={
                          enabled
                            ? itemVariants
                            : {
                                hidden: { opacity: 1, y: 0 },
                                visible: { opacity: 1, y: 0 },
                              }
                        }
                      >
                        <a
                          className="menu-link"
                          href={`#${voice.id}`}
                          onClick={(event) => handleNavigate(event, voice.id)}
                        >
                          <span className="menu-link__index">
                            {voice.index}
                          </span>
                          <span className="menu-link__label">
                            {voice.label}
                          </span>
                          <ArrowUpRight
                            className="menu-link__arrow"
                            size={28}
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        </a>
                      </m.li>
                    ))}
                  </ul>
                </m.nav>

                <m.aside
                  className="menu-aside"
                  initial={
                    enabled ? { opacity: 0, y: 24 } : { opacity: 1, y: 0 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: panelDuration,
                    delay: enabled ? 0.22 : 0,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <p className="menu-aside__eyebrow">
                    <PixelStar className="pixel-star" />
                    {brand.role}
                  </p>
                  <a className="menu-aside__email" href={`mailto:${email}`}>
                    {email}
                  </a>
                  <p className="menu-aside__location">{brand.location}</p>

                  <div className="menu-aside__divider" aria-hidden="true" />

                  <ul className="social-list">
                    {social.items.map((item) => {
                      const name = SOCIAL_LABELS[item.icon] ?? item.icon;
                      return (
                        <li key={item.icon}>
                          <a
                            className="social-pill"
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${name} — ${common.opensInNewTab}`}
                          >
                            <SocialIcon
                              icon={item.icon}
                              className="social-pill__icon"
                            />
                            <span>{name}</span>
                            <ArrowUpRight
                              size={14}
                              aria-hidden="true"
                              className="social-pill__arrow"
                            />
                          </a>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="menu-aside__controls">
                    <LanguageSwitch lang={lang} label={common.languageLabel} />
                    <MotionToggle labels={common.motion} />
                  </div>

                  {/* biome-ignore lint/a11y/useValidAnchor: click is intercepted to close the menu and scroll to the contact section */}
                  <a
                    className="btn btn--primary menu-aside__cta"
                    href="#contact"
                    onClick={(event) => handleNavigate(event, "contact")}
                  >
                    {cta}
                    <span className="btn__icon" aria-hidden="true">
                      <ArrowUpRight size={17} />
                    </span>
                  </a>

                  <p className="status-pill menu-aside__status">
                    <span className="status-dot" aria-hidden="true" />
                    {brand.availability}
                  </p>
                </m.aside>
              </div>
            </div>
          </m.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
