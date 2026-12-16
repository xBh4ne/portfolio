"use client";

import { useCallback, useSyncExternalStore } from "react";

export const MOTION_STORAGE_KEY = "jb-motion-v2";
const MOTION_EVENT = "jb:motionchange";

function readPreference(): boolean {
  if (typeof document === "undefined") return true;
  return document.documentElement.dataset.motion !== "off";
}

function subscribe(onStoreChange: () => void) {
  const handleMotionEvent = () => onStoreChange();
  const handleStorage = (event: StorageEvent) => {
    if (event.key !== MOTION_STORAGE_KEY) return;
    const next = event.newValue !== "off";
    document.documentElement.dataset.motion = next ? "on" : "off";
    onStoreChange();
  };
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  const handleMedia = (event: MediaQueryListEvent) => {
    let hasStoredPreference = false;
    try {
      hasStoredPreference = localStorage.getItem(MOTION_STORAGE_KEY) !== null;
    } catch {
      hasStoredPreference = false;
    }
    if (hasStoredPreference) return;
    document.documentElement.dataset.motion = event.matches ? "off" : "on";
    onStoreChange();
  };

  window.addEventListener(MOTION_EVENT, handleMotionEvent);
  window.addEventListener("storage", handleStorage);
  media.addEventListener("change", handleMedia);

  return () => {
    window.removeEventListener(MOTION_EVENT, handleMotionEvent);
    window.removeEventListener("storage", handleStorage);
    media.removeEventListener("change", handleMedia);
  };
}

function getServerSnapshot(): boolean {
  return true;
}

export function setMotionPreference(enabled: boolean, persist = true) {
  document.documentElement.dataset.motion = enabled ? "on" : "off";
  if (persist) {
    try {
      localStorage.setItem(MOTION_STORAGE_KEY, enabled ? "on" : "off");
    } catch {
      // Storage can be unavailable in private or restricted contexts.
    }
  }
  window.dispatchEvent(new Event(MOTION_EVENT));
}

export function useMotionPreference() {
  const enabled = useSyncExternalStore(
    subscribe,
    readPreference,
    getServerSnapshot,
  );

  const setEnabled = useCallback((next: boolean) => {
    setMotionPreference(next, true);
  }, []);

  const toggle = useCallback(() => {
    setMotionPreference(!readPreference(), true);
  }, []);

  return { enabled, setEnabled, toggle };
}
