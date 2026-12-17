"use client";

const COOKIE_EVENT = "jb:cookiepreferences";

export default function CookiePreferencesButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      className="footer__legal-button"
      onClick={() => window.dispatchEvent(new Event(COOKIE_EVENT))}
    >
      {label}
    </button>
  );
}
