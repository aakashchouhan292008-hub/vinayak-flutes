import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { BRAND } from '../../data/brand';

/**
 * Minimal luxury initial loader showing VINAYAK FLUTES and its tagline.
 * Dismisses immediately once the document is ready — no artificial delay.
 */
export function Preloader() {
  const [visible, setVisible] = useState(() => {
    if (typeof document === 'undefined') return false;
    return document.readyState !== 'complete';
  });
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!visible) return;
    const handleReady = () => {
      requestAnimationFrame(() => setVisible(false));
    };

    if (document.readyState === 'complete') {
      handleReady();
      return;
    }

    window.addEventListener('load', handleReady, { once: true });
    return () => window.removeEventListener('load', handleReady);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="vf-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.1 : 0.55, ease: [0.22, 1, 0.36, 1] }}
          aria-live="polite"
          className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-gradient-to-b from-charcoal via-forest to-charcoal px-6 text-center"
        >
          {/* Minimal Animated Bamboo-Inspired Emblem */}
          <motion.div
            initial={{ scaleX: 0.4, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 flex items-center gap-2"
          >
            <span className="h-[2px] w-10 rounded-full bg-gold/60" />
            <span className="h-2 w-2 rounded-full border border-gold bg-bamboo" />
            <span className="h-[2px] w-10 rounded-full bg-gold/60" />
          </motion.div>

          <p className="font-serif text-3xl font-semibold tracking-[0.22em] text-ivory sm:text-4xl">
            {BRAND.name}
          </p>
          <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.26em] text-gold">
            CRAFTING MUSIC, ONE BREATH AT A TIME.
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
