"use client";

import { useEffect, useRef, useState } from "react";
import { lockSmoothScroll } from "@/lib/smooth-scroll";
import { PixelMark } from "./icons/PixelMark";

const MIN_VISIBLE_MS = 650;
const MAX_LOAD_WAIT_MS = 8000;
const EXIT_FALLBACK_MS = 900;

const SCROLL_KEYS = new Set([
  "ArrowDown",
  "ArrowUp",
  "PageDown",
  "PageUp",
  "Home",
  "End",
  " ",
]);

export default function SitePreloader({ label }: { label: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [leaving, setLeaving] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;

    const html = document.documentElement;
    let finished = false;
    let loaded = false;
    let fontsDone = false;
    let exitStarted = false;
    let minTimer = 0;
    let exitTimer = 0;
    let failSafeTimer = 0;

    const blockScroll = (event: Event) => {
      if (event.cancelable) event.preventDefault();
    };

    const blockScrollKeys = (event: KeyboardEvent) => {
      if (!SCROLL_KEYS.has(event.key)) return;
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT")
      ) {
        return;
      }
      event.preventDefault();
    };

    lockSmoothScroll(true);
    window.addEventListener("wheel", blockScroll, { passive: false });
    window.addEventListener("touchmove", blockScroll, { passive: false });
    window.addEventListener("keydown", blockScrollKeys);

    const unlockScroll = () => {
      lockSmoothScroll(false);
      window.removeEventListener("wheel", blockScroll);
      window.removeEventListener("touchmove", blockScroll);
      window.removeEventListener("keydown", blockScrollKeys);
    };

    const finish = () => {
      if (finished) return;
      finished = true;
      window.clearTimeout(exitTimer);
      unlockScroll();
      setRemoved(true);
      delete html.dataset.preloader;
    };

    const onTransitionEnd = (event: TransitionEvent) => {
      if (event.target !== node || event.propertyName !== "transform") return;
      finish();
    };
    node.addEventListener("transitionend", onTransitionEnd);

    const startExit = () => {
      if (finished || exitStarted) return;
      exitStarted = true;
      unlockScroll();

      if (html.dataset.motion === "off") {
        finish();
        return;
      }

      setLeaving(true);
      exitTimer = window.setTimeout(finish, EXIT_FALLBACK_MS);
    };

    const startCountdown = () => {
      if (finished || exitStarted) return;
      window.clearTimeout(failSafeTimer);
      const wait = Math.max(0, MIN_VISIBLE_MS - performance.now());
      minTimer = window.setTimeout(startExit, wait);
    };

    const maybeStart = () => {
      if (!loaded || !fontsDone) return;
      startCountdown();
    };

    const handleLoad = () => {
      loaded = true;
      maybeStart();
    };

    if (document.readyState === "complete") {
      loaded = true;
    } else {
      window.addEventListener("load", handleLoad, { once: true });
    }

    if (document.fonts?.ready) {
      void document.fonts.ready
        .catch(() => {})
        .then(() => {
          fontsDone = true;
          maybeStart();
        });
    } else {
      fontsDone = true;
    }

    maybeStart();

    failSafeTimer = window.setTimeout(() => {
      loaded = true;
      fontsDone = true;
      maybeStart();
    }, MAX_LOAD_WAIT_MS);

    return () => {
      finished = true;
      unlockScroll();
      window.removeEventListener("load", handleLoad);
      node.removeEventListener("transitionend", onTransitionEnd);
      window.clearTimeout(minTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(failSafeTimer);
    };
  }, []);

  if (removed) return null;

  return (
    <div
      ref={rootRef}
      className={`site-preloader ${leaving ? "is-leaving" : ""}`}
      aria-hidden="true"
    >
      <div className="site-preloader__inner">
        <div className="site-preloader__mark">
          <PixelMark className="site-preloader__pixel" />
        </div>
        <p className="site-preloader__name">Jason Bini</p>
        <p className="site-preloader__status">
          <span className="site-preloader__pixels">
            <span />
            <span />
            <span />
            <span />
          </span>
          <span className="site-preloader__label">{label}</span>
        </p>
      </div>
    </div>
  );
}
