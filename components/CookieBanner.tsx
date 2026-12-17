"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { COOKIE_STORAGE_KEY } from "@/lib/cookie-script";
import type { Lang, Translations } from "@/locales";

type CookieBannerProps = {
  lang: Lang;
  labels: Translations["cookies"]["banner"];
};

export default function CookieBanner({ lang, labels }: CookieBannerProps) {
  const [visible, setVisible] = useState(true);
  const bannerRef = useRef<HTMLElement>(null);
  const focusOnOpenRef = useRef(false);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let hasChoice = false;
    try {
      hasChoice = localStorage.getItem(COOKIE_STORAGE_KEY) !== null;
    } catch {
      hasChoice = false;
    }
    document.documentElement.dataset.cookieConsent = hasChoice
      ? "set"
      : "pending";
    setVisible(!hasChoice);

    const open = () => {
      returnFocusRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      document.documentElement.dataset.cookieConsent = "pending";
      focusOnOpenRef.current = true;
      setVisible(true);
    };
    window.addEventListener("jb:cookiepreferences", open);
    return () => window.removeEventListener("jb:cookiepreferences", open);
  }, []);

  useEffect(() => {
    if (!visible || !focusOnOpenRef.current) return;
    focusOnOpenRef.current = false;
    bannerRef.current
      ?.querySelector<HTMLButtonElement>(".cookie-banner__button")
      ?.focus();
  }, [visible]);

  if (!visible) return null;

  const choose = (choice: "accepted" | "rejected") => {
    try {
      localStorage.setItem(
        COOKIE_STORAGE_KEY,
        JSON.stringify({ choice, date: new Date().toISOString() }),
      );
    } catch {
      // Storage can be unavailable in private browsing; the notice still closes.
    }
    document.documentElement.dataset.cookieConsent = "set";
    setVisible(false);
    const previousFocus = returnFocusRef.current;
    returnFocusRef.current = null;
    if (previousFocus?.isConnected) {
      window.requestAnimationFrame(() => previousFocus.focus());
    }
  };

  return (
    <section
      ref={bannerRef}
      className="cookie-banner"
      aria-label={labels.label}
    >
      <div className="cookie-banner__copy">
        <p className="cookie-banner__title">{labels.title}</p>
        <p className="cookie-banner__text">{labels.text}</p>
        <p className="cookie-banner__links">
          <Link href={`/${lang}/cookies`}>{labels.policy}</Link>
          <span aria-hidden="true">·</span>
          <Link href={`/${lang}/privacy`}>{labels.privacy}</Link>
        </p>
      </div>
      <div className="cookie-banner__actions">
        <button
          type="button"
          className="cookie-banner__button"
          onClick={() => choose("rejected")}
        >
          {labels.reject}
        </button>
        <button
          type="button"
          className="cookie-banner__button"
          onClick={() => choose("accepted")}
        >
          {labels.accept}
        </button>
      </div>
    </section>
  );
}
