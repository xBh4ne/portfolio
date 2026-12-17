"use client";

import { useEffect } from "react";
import { useMotionPreference } from "@/lib/motion-preference";

type GsapModule = typeof import("gsap");
type ScrollTriggerModule = typeof import("gsap/ScrollTrigger");

export default function ScrollCinematics() {
  const { enabled } = useMotionPreference();

  useEffect(() => {
    if (!enabled) return;

    let cancelled = false;
    let dispose: (() => void) | null = null;
    const events: Array<keyof WindowEventMap> = [
      "pointermove",
      "touchstart",
      "keydown",
      "wheel",
      "scroll",
    ];

    const init = async () => {
      const [gsapModule, scrollTriggerModule] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;

      const gsap = gsapModule.gsap as GsapModule["gsap"];
      const ScrollTrigger = (
        scrollTriggerModule as ScrollTriggerModule & {
          default?: ScrollTriggerModule["ScrollTrigger"];
        }
      ).ScrollTrigger;
      if (!ScrollTrigger) return;
      gsap.registerPlugin(ScrollTrigger);

      const cleanups: Array<() => void> = [];

      // Hero copy drifts up and fades slightly as the next section arrives.
      const hero = document.getElementById("home");
      const heroContent = hero?.querySelector<HTMLElement>(".hero__content");
      if (hero && heroContent) {
        gsap.to(heroContent, {
          y: -56,
          autoAlpha: 0.32,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "80% top",
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        });
        cleanups.push(() => {
          gsap.killTweensOf(heroContent);
          gsap.set(heroContent, { clearProps: "all" });
        });
      }

      // The service row crossing the reading line lights up while scrolling.
      const rows = gsap.utils.toArray<HTMLElement>(".service-row");
      rows.forEach((row) => {
        const trigger = ScrollTrigger.create({
          trigger: row,
          start: "top 58%",
          end: "bottom 58%",
          onToggle: (self) => {
            row.classList.toggle("is-current", self.isActive);
          },
        });
        cleanups.push(() => {
          trigger.kill();
          row.classList.remove("is-current");
        });
      });

      // Stats band pops in with a short stagger the first time it enters.
      const statsBand = document.querySelector<HTMLElement>(".stats-band");
      const stats = gsap.utils.toArray<HTMLElement>(".stat");
      if (statsBand && stats.length > 0) {
        const trigger = ScrollTrigger.create({
          trigger: statsBand,
          start: "top 90%",
          once: true,
          onEnter: () => {
            gsap.from(stats, {
              y: 26,
              autoAlpha: 0,
              duration: 0.75,
              ease: "power3.out",
              stagger: 0.08,
              clearProps: "transform,opacity,visibility",
            });
          },
        });
        cleanups.push(() => trigger.kill());
      }

      ScrollTrigger.refresh();
      dispose = () => {
        cleanups.forEach((cleanup) => {
          cleanup();
        });
      };
    };

    const clearListeners = () => {
      events.forEach((name) => {
        window.removeEventListener(name, onIntent);
      });
    };

    const onIntent = () => {
      clearListeners();
      void init();
    };

    events.forEach((name) => {
      window.addEventListener(name, onIntent, { once: true, passive: true });
    });

    if (window.scrollY > 8) onIntent();

    return () => {
      cancelled = true;
      clearListeners();
      dispose?.();
    };
  }, [enabled]);

  return null;
}
