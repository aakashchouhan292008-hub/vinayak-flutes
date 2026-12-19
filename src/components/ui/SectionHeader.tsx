import { motion } from 'framer-motion';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

/**
 * Editorial section header with gold eyebrow, serif title, and smooth viewport reveal.
 */
export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  light = false,
}: SectionHeaderProps) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`max-w-2xl ${alignment}`}
    >
      <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-gold">
        {eyebrow}
      </p>
      <h2
        className={`font-serif text-3xl font-medium leading-[1.12] sm:text-4xl lg:text-5xl ${
          light ? 'text-charcoal' : 'text-ivory'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-sm leading-relaxed sm:text-base ${
            light ? 'text-charcoal/75' : 'text-ivory-muted/85'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
