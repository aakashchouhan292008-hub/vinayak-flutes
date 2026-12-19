import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import type { HTMLMotionProps } from 'framer-motion';
import type { MouseEvent, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-gold text-charcoal hover:bg-gold-light shadow-[0_8px_28px_-6px_rgba(197,164,109,0.45)] border border-gold-light/40',
  secondary:
    'bg-forest text-ivory hover:bg-forest-light border border-gold/25',
  outline:
    'bg-transparent text-ivory border border-gold/45 hover:border-gold hover:bg-gold/10',
  ghost:
    'bg-transparent text-ivory-muted hover:text-ivory hover:bg-ivory/5 border border-transparent',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-xs tracking-[0.14em]',
  md: 'px-6 py-3 text-xs sm:text-sm tracking-[0.14em]',
  lg: 'px-8 py-4 text-sm tracking-[0.16em]',
};

/**
 * Reusable luxury button with tactile Framer Motion micro-interactions
 * and subtle desktop magnetic hover pull.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  onMouseMove,
  onMouseLeave,
  ...props
}: ButtonProps) {
  const reducedMotion = useReducedMotion();
  const magX = useMotionValue(0);
  const magY = useMotionValue(0);
  const springX = useSpring(magX, { stiffness: 260, damping: 20 });
  const springY = useSpring(magY, { stiffness: 260, damping: 20 });

  const handleMove = (e: MouseEvent<HTMLButtonElement>) => {
    onMouseMove?.(e);
    if (
      reducedMotion ||
      typeof window === 'undefined' ||
      !window.matchMedia('(pointer: fine)').matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const offsetX = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
    const offsetY = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
    magX.set(offsetX);
    magY.set(offsetY);
  };

  const handleLeave = (e: MouseEvent<HTMLButtonElement>) => {
    onMouseLeave?.(e);
    magX.set(0);
    magY.set(0);
  };

  return (
    <motion.button
      style={{ x: springX, y: springY }}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`inline-flex items-center justify-center gap-2.5 rounded-full font-medium uppercase transition-colors duration-300 cursor-pointer disabled:opacity-50 disabled:pointer-events-none ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
