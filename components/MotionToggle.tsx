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
      className={`motion-toggle ${enabled ? "is-on" : "is-off"} ${className}`}
      onClick={toggle}
      aria-pressed={enabled}
    >
      <span className="motion-toggle__bars" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      {showLabel ? (
        <>
          <span className="motion-toggle__text">
            {labels.label}{" "}
            <span className="motion-toggle__state">
              {enabled ? labels.on : labels.off}
            </span>
          </span>
          <span className="motion-toggle__short" aria-hidden="true">
            {enabled ? labels.on : labels.off}
          </span>
        </>
      ) : null}
    </button>
  );
}
