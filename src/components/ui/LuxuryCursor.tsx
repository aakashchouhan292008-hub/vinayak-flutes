import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

/**
 * Desktop-only subtle Antique Gold cursor ring that complements the native pointer
 * without interfering with normal mouse behavior or accessibility.
 */
export function LuxuryCursor() {
  const reducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);
  const [hoveringMedia, setHoveringMedia] = useState(false);
  const [visible, setVisible] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, { stiffness: 320, damping: 28, mass: 0.5 });
  const y = useSpring(rawY, { stiffness: 320, damping: 28, mass: 0.5 });

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const isInteractive = Boolean(
        target.closest('a, button, [role="button"], input, select, textarea'),
      );
      const isMedia = Boolean(target.closest('img, figure'));
      setHoveringInteractive(isInteractive);
      setHoveringMedia(isMedia && !isInteractive);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [reducedMotion, rawX, rawY, visible]);

  if (!enabled || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      animate={{
        scale: hoveringInteractive ? 1.55 : hoveringMedia ? 1.85 : 1,
        opacity: hoveringInteractive ? 0.85 : hoveringMedia ? 0.65 : 0.45,
      }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="pointer-events-none fixed left-0 top-0 z-[60] -ml-4 -mt-4 hidden h-8 w-8 rounded-full border border-gold/70 bg-gold/5 backdrop-blur-[1px] lg:block"
    />
  );
}
