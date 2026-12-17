"use client";

import { useMotionPreference } from "@/lib/motion-preference";

type MotionLabels = {
  label: string;
  on: string;
  off: string;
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

  return (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      aria-label={labels.label}
      className={`motion-toggle ${enabled ? "is-on" : "is-off"} ${className}`}
      onClick={toggle}
    >
      {showLabel ? (
        <span className="motion-toggle__label" aria-hidden="true">
          {labels.label}
        </span>
      ) : null}
      <span className="motion-toggle__track" aria-hidden="true">
        <span className="motion-toggle__thumb" />
      </span>
    </button>
  );
}
