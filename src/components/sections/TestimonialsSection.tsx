import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Quote, Star, User } from 'lucide-react';
import { useState } from 'react';
import { SAMPLE_TESTIMONIALS } from '../../data/support';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';

/**
 * Customer Testimonials Carousel:
 * Clearly labelled sample placeholders ready to be replaced with verified reviews.
 */
export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = SAMPLE_TESTIMONIALS[activeIndex];

  const handlePrev = () => {
    setActiveIndex(
      (idx) =>
        (idx - 1 + SAMPLE_TESTIMONIALS.length) % SAMPLE_TESTIMONIALS.length,
    );
  };

  const handleNext = () => {
    setActiveIndex((idx) => (idx + 1) % SAMPLE_TESTIMONIALS.length);
  };

  return (
    <section
      id="testimonials"
      className="border-t border-gold/15 bg-gradient-to-b from-charcoal via-forest/35 to-charcoal py-20 text-ivory sm:py-28"
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="Community Voices"
            title="WORDS FROM OUR MUSIC COMMUNITY"
            subtitle="Every flute creates a connection. Here's what our customers have to say."
          />

          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={handlePrev}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 bg-charcoal/70 text-ivory transition-colors hover:border-gold hover:text-gold cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={handleNext}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 bg-charcoal/70 text-ivory transition-colors hover:border-gold hover:text-gold cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Carousel Stage */}
        <div className="mt-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto max-w-4xl rounded-3xl border border-gold/25 bg-gradient-to-br from-forest/65 via-charcoal/90 to-charcoal p-8 shadow-[0_24px_60px_-18px_rgba(0,0,0,0.65)] sm:p-12"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-1.5 text-gold">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4"
                      fill={i < current.rating ? 'currentColor' : 'none'}
                      strokeWidth={1.6}
                    />
                  ))}
                </div>

                {current.isPlaceholder && (
                  <span className="rounded-full border border-gold/30 bg-charcoal/75 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-bamboo">
                    Sample Placeholder
                  </span>
                )}
              </div>

              <Quote
                className="mt-6 h-8 w-8 text-gold/45"
                strokeWidth={1.4}
              />

              <p className="mt-4 font-serif text-2xl font-normal leading-relaxed text-ivory sm:text-3xl">
                &ldquo;{current.feedback}&rdquo;
              </p>

              <div className="mt-8 flex items-center gap-4 border-t border-gold/15 pt-6">
                {current.photo ? (
                  <img
                    src={current.photo}
                    alt={current.customerName}
                    className="h-12 w-12 rounded-full border border-gold/35 object-cover"
                  />
                ) : (
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 bg-forest/70 text-gold">
                    <User className="h-5 w-5" strokeWidth={1.6} />
                  </div>
                )}

                <div>
                  <p className="font-serif text-xl font-medium text-ivory">
                    {current.customerName}
                  </p>
                  <p className="text-xs uppercase tracking-[0.16em] text-ivory-muted/70">
                    {current.roleOrLabel}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Pagination Dots */}
          <div className="mt-6 flex items-center justify-center gap-2.5">
            {SAMPLE_TESTIMONIALS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={`View testimonial ${idx + 1}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  activeIndex === idx
                    ? 'w-8 bg-gold'
                    : 'w-2 bg-gold/30 hover:bg-gold/60'
                }`}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
