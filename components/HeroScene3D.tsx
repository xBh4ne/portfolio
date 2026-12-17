"use client";

import { useEffect, useRef } from "react";
import { useMotionPreference } from "@/lib/motion-preference";
import HeroSceneFallback from "./HeroSceneFallback";

type IdleWindow = Window & {
  requestIdleCallback?: (
    callback: () => void,
    options?: { timeout: number },
  ) => number;
  cancelIdleCallback?: (handle: number) => void;
};

function supportsWebGl() {
  try {
    const probe = document.createElement("canvas");
    const context =
      probe.getContext("webgl2", { alpha: true, antialias: true }) ??
      probe.getContext("webgl", { alpha: true, antialias: true });
    if (!context) return false;
    const lose = (context as WebGLRenderingContext).getExtension(
      "WEBGL_lose_context",
    );
    lose?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export default function HeroScene3D({
  className = "",
}: {
  className?: string;
}) {
  const { enabled } = useMotionPreference();
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;
    const container = sceneRef.current;
    if (!container) return;

    let cancelled = false;
    let started = false;
    let idleHandle = 0;
    let timeoutHandle = 0;
    let loadHandler: (() => void) | null = null;
    let dispose: (() => void) | null = null;
    const intentEvents = [
      "pointermove",
      "pointerdown",
      "touchstart",
      "scroll",
      "wheel",
      "keydown",
    ] as const;

    const start = () => {
      if (started || cancelled) return;
      started = true;
      if (!supportsWebGl()) return;

      void import("@/lib/hero-three")
        .then(async (module) => {
          if (cancelled) return;
          const handle = await module.mountHeroScene(container);
          if (cancelled) {
            handle?.dispose();
            return;
          }
          if (!handle) return;
          dispose = handle.dispose;
          container.classList.add("is-ready");
        })
        .catch(() => {
          container.classList.remove("is-ready");
        });
    };

    const idleWindow = window as IdleWindow;
    const schedule = () => {
      if (cancelled || started) return;
      if (typeof idleWindow.requestIdleCallback === "function") {
        idleHandle = idleWindow.requestIdleCallback(start, { timeout: 600 });
      } else {
        timeoutHandle = window.setTimeout(start, 80);
      }
    };

    const clearIntentListeners = () => {
      for (const name of intentEvents) {
        window.removeEventListener(name, onIntent);
      }
    };

    const onIntent = () => {
      clearIntentListeners();
      schedule();
    };

    const arm = () => {
      if (cancelled || started) return;
      for (const name of intentEvents) {
        window.addEventListener(name, onIntent, { once: true, passive: true });
      }
    };

    if (document.readyState === "complete") {
      arm();
    } else {
      loadHandler = arm;
      window.addEventListener("load", loadHandler, { once: true });
    }

    return () => {
      cancelled = true;
      clearIntentListeners();
      if (loadHandler) window.removeEventListener("load", loadHandler);
      if (idleHandle && idleWindow.cancelIdleCallback) {
        idleWindow.cancelIdleCallback(idleHandle);
      }
      if (timeoutHandle) window.clearTimeout(timeoutHandle);
      dispose?.();
      dispose = null;
      container.classList.remove("is-ready", "is-dragging");
    };
  }, [enabled]);

  return (
    <div
      ref={sceneRef}
      className={`hero-3d ${className}`}
      aria-hidden="true"
      data-cursor="hover"
    >
      <HeroSceneFallback />
    </div>
  );
}
