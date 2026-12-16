import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import "./globals.css";
import { PixelMark, PixelStar } from "@/components/icons/PixelMark";
import { fontVariables } from "@/lib/fonts";

export const metadata: Metadata = {
  title: "404 — Pagina non trovata | Jason Bini",
  description: "La pagina che cerchi non esiste o è stata spostata.",
};

export default function GlobalNotFound() {
  return (
    <html lang="it" className={fontVariables}>
      <body>
        <main className="not-found">
          <div className="not-found__glow" aria-hidden="true" />
          <div className="shell not-found__inner">
            <a className="brand" href="/it" aria-label="Jason Bini — Home">
              <span className="brand__mark" aria-hidden="true">
                <PixelMark className="brand__pixel" />
              </span>
              <span className="brand__name">Jason Bini</span>
            </a>

            <p className="eyebrow not-found__eyebrow">
              <PixelStar className="eyebrow__star" />
              …/ ERROR 404 — NOT FOUND …
            </p>

            <h1 className="not-found__title">
              Pagina <span className="serif-accent">non trovata.</span>
            </h1>

            <p className="not-found__desc">
              La pagina che cerchi non esiste o è stata spostata.
              <br />
              <span lang="en">
                The page you are looking for doesn&apos;t exist or has been
                moved.
              </span>
            </p>

            <div className="not-found__actions">
              <a className="btn btn--primary" href="/it">
                Torna alla home
                <span className="btn__icon" aria-hidden="true">
                  <ArrowUpRight size={17} />
                </span>
              </a>
              <a className="btn btn--ghost" href="/en" lang="en">
                Go to the English home
              </a>
            </div>

            <span className="not-found__code" aria-hidden="true">
              404
            </span>
          </div>
        </main>
      </body>
    </html>
  );
}
