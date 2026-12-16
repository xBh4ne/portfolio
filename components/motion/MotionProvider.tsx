"use client";

import { LazyMotion, MotionConfig } from "motion/react";
import { useMotionPreference } from "@/lib/motion-preference";

const loadFeatures = () =>
  import("./motion-features").then((module) => module.default);

export default function MotionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { enabled } = useMotionPreference();

  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion={enabled ? "never" : "always"}>
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
