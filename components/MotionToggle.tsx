"use client";

import { useMotionPreference } from "@/lib/motion-preference";

type MotionLabels = {
  label: string;
  on: string;
  off: string;
  enable: string;
  disable: string;
};

export default function MotionToggle({
  labels,
  className = "",
  showLabel = true,
}: {
  labels: MotionLabels;
  className?: string;
  showLabel?: boolean;
}) {
  const { enabled, toggle } = useMotionPreference();
  const accessibleLabel = enabled ? labels.disable : labels.enable;

  return (
    <button
      type="button"
      className={`motion-toggle ${enabled ? "is-on" : "is-off"} ${className}`}
      onClick={toggle}
      aria-pressed={enabled}
      aria-label={accessibleLabel}
      title={accessibleLabel}
    >
      <span className="motion-toggle__bars" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      {showLabel ? (
        <span className="motion-toggle__text">
          <span className="motion-toggle__name">{labels.label}</span>
          <span className="motion-toggle__state">
            {enabled ? labels.on : labels.off}
          </span>
        </span>
      ) : null}
    </button>
  );
}
