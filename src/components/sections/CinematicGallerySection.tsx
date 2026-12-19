import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Expand,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
} from '../../data/gallery';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';

const FALLBACK_IMAGE = '/images/hero-bansuri.jpg';

function scrollToCollection() {
  const el = document.getElementById('collection');
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/**
 * Editorial Cinematic Photo Gallery with masonry layout, category filtering,
 * parallax accents, lazy-loaded images with fallback, and full-screen lightbox.
 */
export function CinematicGallerySection() {
  const [activeCategory, setActiveCategory] = useState<'All' | GalleryCategory>(
    'All',
  );
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const ambientGlowY = useTransform(scrollYProgress, [0, 1], ['-10%', '12%']);

  const visibleItems = useMemo(() => {
    if (activeCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  // Keyboard navigation inside Lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((idx) =>
          idx === null ? null : (idx + 1) % visibleItems.length,
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((idx) =>
          idx === null
            ? null
            : (idx - 1 + visibleItems.length) % visibleItems.length,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, visibleItems.length]);

  const activeLightboxItem =
    lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-gold/15 bg-gradient-to-b from-forest via-forest/90 to-charcoal py-20 text-ivory sm:py-28"
    >
      {/* Subtle Parallax Ambient Golden Glow */}
      <motion.div
        style={{ y: ambientGlowY }}
        className="pointer-events-none absolute inset-x-0 top-1/4 mx-auto h-96 max-w-3xl rounded-full bg-gold/10 blur-[120px]"
      />

      <Container className="relative z-10">
        <SectionHeader
          eyebrow="Visual Portfolio"
          title="THE BEAUTY OF EVERY NOTE"
          subtitle="A closer look at the art, nature and craftsmanship behind Vinayak Flutes."
        />

        {/* Category Filter Pills */}
        <div className="mt-10 flex flex-wrap gap-2">
          {GALLERY_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => {
                setActiveCategory(category);
                setLightboxIndex(null);
              }}
              className={`rounded-full border px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                activeCategory === category
                  ? 'border-gold bg-gold text-charcoal'
                  : 'border-gold/25 bg-charcoal/55 text-ivory-muted hover:border-gold/60 hover:text-ivory'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Editorial Masonry Grid */}
        <div className="mt-12 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          {visibleItems.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.65,
                delay: Math.min(idx * 0.05, 0.3),
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={() => setLightboxIndex(idx)}
              className="group relative break-inside-avoid overflow-hidden rounded-2xl border border-gold/20 bg-charcoal shadow-[0_20px_50px_-18px_rgba(0,0,0,0.65)] transition-colors duration-300 hover:border-gold/55 cursor-pointer"
            >
              <div className={`relative w-full overflow-hidden ${item.aspectClass}`}>
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_IMAGE;
                  }}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent" />

                {/* Hover Expand Pill */}
                <span className="pointer-events-none absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-charcoal/75 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-gold opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                  <Expand className="h-3 w-3" />
                  Inspect
                </span>

                <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-gold">
                    {item.category}
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-medium text-ivory sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ivory-muted/80">
                    {item.caption}
                  </p>
                </figcaption>
              </div>
            </motion.figure>
          ))}
        </div>

        {/* Closing Editorial Quote & Collection CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20 border-t border-gold/20 pt-14 text-center"
        >
          <p className="mx-auto max-w-3xl font-serif text-2xl font-medium tracking-[0.04em] text-ivory sm:text-4xl">
            EVERY FLUTE HAS A STORY.{' '}
            <span className="italic text-bamboo">
              EVERY NOTE HAS AN EMOTION.
            </span>
          </p>
          <div className="mt-8">
            <Button size="lg" variant="primary" onClick={scrollToCollection}>
              EXPLORE OUR COLLECTION
              <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
            </Button>
          </div>
        </motion.div>
      </Container>

      {/* Full-Screen Lightbox */}
      <AnimatePresence>
        {activeLightboxItem && lightboxIndex !== null && (
          <motion.div
            key="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-charcoal/95 p-4 backdrop-blur-2xl sm:p-8"
          >
            {/* Top Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-between"
            >
              <div className="text-xs uppercase tracking-[0.2em] text-gold">
                {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                {String(visibleItems.length).padStart(2, '0')} ·{' '}
                {activeLightboxItem.category}
              </div>
              <button
                type="button"
                aria-label="Close lightbox"
                onClick={() => setLightboxIndex(null)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-charcoal/70 text-ivory hover:border-gold hover:text-gold cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Center Image + Nav Arrows */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative mx-auto flex w-full max-w-5xl flex-1 items-center justify-center py-4"
            >
              <button
                type="button"
                aria-label="Previous image"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + visibleItems.length) %
                      visibleItems.length,
                  )
                }
                className="absolute left-0 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 bg-charcoal/80 text-ivory backdrop-blur-md transition-colors hover:border-gold hover:text-gold sm:-left-6 cursor-pointer"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>

              <motion.img
                key={activeLightboxItem.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3 }}
                src={activeLightboxItem.image}
                alt={activeLightboxItem.title}
                onError={(e) => {
                  e.currentTarget.src = FALLBACK_IMAGE;
                }}
                className="max-h-[70vh] w-auto rounded-2xl border border-gold/25 object-contain shadow-2xl"
              />

              <button
                type="button"
                aria-label="Next image"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % visibleItems.length)
                }
                className="absolute right-0 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 bg-charcoal/80 text-ivory backdrop-blur-md transition-colors hover:border-gold hover:text-gold sm:-right-6 cursor-pointer"
              >
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>

            {/* Bottom Caption */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto max-w-2xl text-center"
            >
              <h3 className="font-serif text-2xl text-ivory sm:text-3xl">
                {activeLightboxItem.title}
              </h3>
              <p className="mt-1.5 text-sm text-ivory-muted/85">
                {activeLightboxItem.caption}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
