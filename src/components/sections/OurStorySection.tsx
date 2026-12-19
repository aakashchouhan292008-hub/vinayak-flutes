import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import {
  BRAND_TIMELINE,
  CRAFTSMANSHIP_GALLERY,
  OUR_STORY_CONTENT,
  STORY_CTA,
} from '../../data/story';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';

function scrollToShop() {
  const el = document.getElementById('products');
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/**
 * Cinematic Our Story & Craftsmanship Section:
 * - Warm Ivory editorial story band with parallax photography & authentic 2018–Present timeline
 * - Deep Forest Green asymmetric Craftsmanship Gallery
 * - Call to Action linking directly to the Shop / Product Showcase (#products)
 */
export function OurStorySection() {
  const storyRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: storyRef,
    offset: ['start end', 'end start'],
  });

  const editorialImageY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <section id="craftsmanship" className="relative overflow-hidden">
      {/* Band 1: Warm Ivory — Editorial Story & Brand Timeline */}
      <div
        ref={storyRef}
        className="border-t border-forest/15 bg-ivory py-20 text-charcoal sm:py-28"
      >
        <Container>
          <SectionHeader
            eyebrow={OUR_STORY_CONTENT.eyebrow}
            title={OUR_STORY_CONTENT.heading}
            subtitle={OUR_STORY_CONTENT.subtitle}
            light
          />

          <div className="mt-14 grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Asymmetric Large Editorial Photography with Subtle Parallax */}
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <div className="relative overflow-hidden rounded-2xl border border-forest/15 bg-charcoal shadow-[0_24px_60px_-18px_rgba(20,37,29,0.28)]">
                <motion.div
                  style={{ y: editorialImageY }}
                  className="aspect-[4/5] w-full scale-110 sm:aspect-[5/4] lg:aspect-[4/5]"
                >
                  <img
                    src="/images/craft/bamboo-selection.jpg"
                    alt="Artisan inspecting seasoned Indian bamboo culms at Vinayak Flutes"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </motion.div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/55 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between border-t border-ivory/20 pt-3 text-[11px] uppercase tracking-[0.2em] text-ivory">
                  <span>Vinayak Flutes</span>
                  <span className="text-bamboo">Since 2018</span>
                </div>
              </div>
            </motion.div>

            {/* Right: Brand Story Narrative & 2018–Present Timeline */}
            <div className="lg:col-span-6">
              <div className="space-y-5">
                {OUR_STORY_CONTENT.paragraphs.map((paragraph, idx) => (
                  <motion.p
                    key={idx}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{
                      duration: 0.65,
                      delay: idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`leading-relaxed ${
                      idx === 0
                        ? 'font-serif text-2xl font-medium text-forest sm:text-[1.65rem]'
                        : 'text-sm text-charcoal/80 sm:text-base'
                    }`}
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </div>

              {/* Brand Timeline: 2018 & Present */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.75, delay: 0.2 }}
                className="mt-10 rounded-2xl border border-forest/15 bg-white/70 p-6 sm:p-8"
              >
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold-dark">
                  Our Journey
                </p>

                <div className="mt-6 space-y-6 border-l border-gold/50 pl-6">
                  {BRAND_TIMELINE.map((milestone) => (
                    <div key={milestone.year} className="relative">
                      <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-ivory bg-gold-dark" />
                      <p className="font-serif text-2xl font-semibold text-forest">
                        {milestone.year}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-charcoal/80 sm:text-base">
                        {milestone.description}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </Container>
      </div>

      {/* Band 2: Deep Forest Green — Asymmetric Craftsmanship Gallery & CTA */}
      <div className="relative border-t border-gold/15 bg-gradient-to-b from-forest via-forest/95 to-charcoal py-20 text-ivory sm:py-28">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, rgba(216,188,142,0.5) 0px, rgba(216,188,142,0.5) 1px, transparent 1px, transparent 76px)',
          }}
        />

        <Container className="relative z-10">
          <SectionHeader
            eyebrow="Craftsmanship Gallery"
            title="Patience Shaped in Bamboo"
            subtitle="From selecting raw bamboo to refining every tone hole, each stage honors the quiet discipline of the craft."
          />

          {/* Asymmetric 12-Column Editorial Gallery */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-12">
            {CRAFTSMANSHIP_GALLERY.map((item, idx) => (
              <motion.figure
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.7,
                  delay: Math.min(idx * 0.07, 0.35),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group relative overflow-hidden rounded-2xl border border-gold/20 bg-charcoal ${item.spanClass}`}
              >
                <img
                  src={item.image}
                  alt={item.label}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/25 to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 p-6">
                  <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-gold">
                    {item.label}
                  </p>
                  <p className="mt-1.5 font-serif text-xl text-ivory sm:text-2xl">
                    {item.caption}
                  </p>
                </figcaption>
              </motion.figure>
            ))}
          </div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="mt-20 rounded-3xl border border-gold/25 bg-gradient-to-r from-charcoal/85 via-forest/80 to-charcoal/85 p-8 text-center shadow-[0_24px_60px_-15px_rgba(0,0,0,0.6)] backdrop-blur-md sm:p-14"
          >
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-gold">
              Vinayak Flutes
            </p>
            <h3 className="mt-3 font-serif text-3xl font-medium text-ivory sm:text-5xl">
              {STORY_CTA.heading}
            </h3>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-ivory-muted/85 sm:text-base">
              {STORY_CTA.description}
            </p>
            <div className="mt-8">
              <Button size="lg" variant="primary" onClick={scrollToShop}>
                {STORY_CTA.buttonLabel}
                <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
              </Button>
            </div>
          </motion.div>
        </Container>
      </div>
    </section>
  );
}
