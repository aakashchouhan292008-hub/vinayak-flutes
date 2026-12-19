import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { MouseEvent } from 'react';
import type { FluteCategoryCardData } from '../../data/collections';

interface CategoryCardProps {
  category: FluteCategoryCardData;
  index?: number;
  variant?: 'dark' | 'ivory' | 'featured';
  onSelect: (filterKey: string) => void;
}

/**
 * Interactive editorial category card with subtle 3D pointer tilt,
 * image zoom on hover, and smooth scroll-triggered entrance.
 */
export function CategoryCard({
  category,
  index = 0,
  variant = 'dark',
  onSelect,
}: CategoryCardProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 22 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const isIvory = variant === 'ivory';
  const isFeatured = variant === 'featured';

  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{
        duration: 0.7,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ perspective: 1000 }}
      className="h-full"
    >
      <motion.button
        type="button"
        onClick={() => onSelect(category.filterKey)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className={`group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border text-left transition-colors duration-300 cursor-pointer ${
          isFeatured
            ? 'border-gold/35 bg-gradient-to-br from-forest via-forest/95 to-charcoal text-ivory shadow-[0_28px_70px_-18px_rgba(0,0,0,0.65)] hover:border-gold/70 lg:grid lg:grid-cols-12 lg:items-center'
            : isIvory
              ? 'border-forest/15 bg-white/75 text-charcoal shadow-[0_18px_45px_-20px_rgba(20,37,29,0.2)] hover:border-gold/65'
              : 'border-gold/20 bg-charcoal-light/85 text-ivory shadow-[0_20px_50px_-18px_rgba(0,0,0,0.6)] hover:border-gold/55'
        }`}
      >
        {/* Photography Container */}
        <div
          className={`relative overflow-hidden bg-charcoal ${
            isFeatured
              ? 'aspect-[16/10] w-full lg:col-span-7 lg:aspect-[16/11] lg:h-full'
              : isIvory
                ? 'aspect-[16/10] w-full'
                : 'aspect-[4/3] w-full'
          }`}
        >
          <img
            src={category.image}
            alt={category.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div
            className={`pointer-events-none absolute inset-0 ${
              isFeatured
                ? 'bg-gradient-to-t from-charcoal/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-forest/75'
                : 'bg-gradient-to-t from-charcoal/65 via-charcoal/10 to-transparent'
            }`}
          />
          <span className="absolute left-4 top-4 rounded-full border border-gold/35 bg-charcoal/70 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-gold backdrop-blur-md">
            {category.eyebrow}
          </span>
        </div>

        {/* Editorial Content */}
        <div
          className={`flex flex-1 flex-col justify-between ${
            isFeatured ? 'p-7 sm:p-10 lg:col-span-5' : 'p-6 sm:p-7'
          }`}
        >
          <div>
            <h3
              className={`font-serif font-medium tracking-tight ${
                isFeatured
                  ? 'text-3xl sm:text-4xl text-ivory'
                  : isIvory
                    ? 'text-2xl sm:text-3xl text-charcoal'
                    : 'text-2xl text-ivory'
              }`}
            >
              {category.title}
            </h3>
            <p
              className={`mt-3 text-sm leading-relaxed ${
                isIvory ? 'text-charcoal/75' : 'text-ivory-muted/85'
              }`}
            >
              {category.description}
            </p>
          </div>

          <div
            className={`mt-6 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] transition-colors duration-300 ${
              isIvory
                ? 'text-forest group-hover:text-gold-dark'
                : 'text-gold group-hover:text-gold-light'
            }`}
          >
            <span>Explore Collection</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1.5"
              strokeWidth={1.8}
            />
          </div>
        </div>
      </motion.button>
    </motion.div>
  );
}
