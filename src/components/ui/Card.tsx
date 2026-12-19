import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

type CardVariant = 'dark' | 'forest' | 'ivory' | 'glass';

interface CardProps {
  children: ReactNode;
  variant?: CardVariant;
  className?: string;
  hoverable?: boolean;
}

const VARIANT_CLASSES: Record<CardVariant, string> = {
  dark: 'bg-charcoal-light/90 border border-gold/15 text-ivory',
  forest: 'bg-forest/80 border border-bamboo/20 text-ivory',
  ivory: 'bg-ivory border border-forest/15 text-charcoal',
  glass: 'glass-dark text-ivory',
};

/**
 * Reusable luxury card surface with subtle hairline border and smooth entrance.
 */
export function Card({
  children,
  variant = 'dark',
  className = '',
  hoverable = true,
}: CardProps) {
  return (
    <motion.div
      whileHover={hoverable ? { y: -4 } : undefined}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`rounded-2xl transition-colors duration-300 ${
        hoverable ? 'hover:border-gold/45 hover:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.6)]' : ''
      } ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {children}
    </motion.div>
  );
}
