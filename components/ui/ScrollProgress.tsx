"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Hairline gold scroll-progress bar pinned to the top of the viewport.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2.5px] z-[60] origin-left pointer-events-none"
      style={{
        scaleX,
        background: "linear-gradient(90deg, #A67C2E 0%, #E8C86D 50%, #C9A84C 100%)",
      }}
    />
  );
}
