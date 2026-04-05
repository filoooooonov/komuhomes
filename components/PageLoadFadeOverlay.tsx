"use client";

import { motion } from "motion/react";
import { useState } from "react";

export function PageLoadFadeOverlay() {
  const [isComplete, setIsComplete] = useState(false);

  if (isComplete) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[10000] bg-white"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{
        duration: 1,
        ease: [0.22, 1, 0.36, 1],
      }}
      onAnimationComplete={() => setIsComplete(true)}
    />
  );
}
