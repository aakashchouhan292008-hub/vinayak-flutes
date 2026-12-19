import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';

/**
 * Hairline Antique Gold scroll-progress bar at the top edge of the viewport.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const reducedMotion = useReducedMotion();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  if (reducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-gold-dark via-gold to-bamboo"
    />
  );
}
