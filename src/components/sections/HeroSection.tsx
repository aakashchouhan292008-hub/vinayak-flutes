import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Compass, Sparkles } from 'lucide-react';
import { lazy, Suspense, useRef } from 'react';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';

const LazyHeroCanvas = lazy(() => import('../three/HeroCanvas'));

const FLOATING_LEAVES = [
  { id: 'leaf-1', top: '14%', left: '6%', size: 54, rotate: -22, duration: 14, delay: 0 },
  { id: 'leaf-2', top: '72%', left: '12%', size: 42, rotate: 35, duration: 17, delay: 1.5 },
  { id: 'leaf-3', top: '20%', right: '8%', size: 48, rotate: 18, duration: 15, delay: 0.8 },
  { id: 'leaf-4', top: '76%', right: '14%', size: 58, rotate: -38, duration: 19, delay: 2.2 },
] as const;

const HEADING_LINES = ['WHERE BAMBOO', 'MEETS MUSIC'] as const;

function scrollToSection(sectionId: string) {
  const el = document.getElementById(sectionId);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/**
 * Subtle SVG bamboo leaf silhouette used sparingly in the hero atmosphere.
 */
function BambooLeafSvg({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size * 2.2}
      viewBox="0 0 40 88"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M20 2C29 22 36 46 20 86C4 46 11 22 20 2Z"
        fill="url(#bambooLeafGrad)"
      />
      <path
        d="M20 8V82"
        stroke="rgba(216,188,142,0.22)"
        strokeWidth="0.8"
      />
      <defs>
        <linearGradient
          id="bambooLeafGrad"
          x1="20"
          y1="2"
          x2="20"
          y2="86"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#D8BC8E" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#14251D" stopOpacity="0.06" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * Full-screen cinematic hero section for VINAYAK FLUTES featuring
 * a realistic interactive 3D Assam bamboo Bansuri, floating leaves,
 * golden ambient lighting, and scroll-triggered parallax.
 */
export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const stageParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden bg-charcoal pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Deep Forest Green & Charcoal Gradient Background + Subtle Bamboo Fiber Texture */}
      <motion.div
        style={{ y: bgParallaxY }}
        className="pointer-events-none absolute inset-0"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 72% 46%, rgba(197, 164, 109, 0.16) 0%, rgba(20, 37, 29, 0.72) 42%, rgba(21, 24, 23, 0.98) 82%)',
          }}
        />
        {/* Subtle vertical bamboo-culm inspired hairline texture */}
        <div
          className="absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, rgba(216,188,142,0.5) 0px, rgba(216,188,142,0.5) 1px, transparent 1px, transparent 64px)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-charcoal/55" />
      </motion.div>

      {/* Subtle Floating Bamboo Leaves */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {FLOATING_LEAVES.map((leaf) => (
          <motion.div
            key={leaf.id}
            style={{
              top: leaf.top,
              left: 'left' in leaf ? leaf.left : undefined,
              right: 'right' in leaf ? leaf.right : undefined,
            }}
            initial={{ opacity: 0, rotate: leaf.rotate }}
            animate={{
              opacity: [0.22, 0.42, 0.22],
              y: [0, -18, 0],
              x: [0, 8, 0],
              rotate: [leaf.rotate, leaf.rotate + 6, leaf.rotate],
            }}
            transition={{
              duration: leaf.duration,
              delay: leaf.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute hidden sm:block blur-[0.5px]"
          >
            <BambooLeafSvg size={leaf.size} />
          </motion.div>
        ))}
      </div>

      <Container className="relative z-10">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Editorial Typography & CTAs */}
          <motion.div
            style={{ opacity: contentOpacity }}
            className="order-2 text-center lg:order-1 lg:col-span-6 lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-gold/30 bg-forest/60 px-4 py-1.5 backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-gold" strokeWidth={1.6} />
              <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-bamboo">
                Vinayak Flutes · Concert Assam Bansuri
              </span>
            </motion.div>

            {/* Staggered Masked Heading Entrance */}
            <h1 className="mt-7 font-serif text-4xl font-medium leading-[1.04] tracking-[0.02em] text-ivory sm:text-6xl xl:text-[4.5rem]">
              {HEADING_LINES.map((line, index) => (
                <span key={line} className="block overflow-hidden pb-1">
                  <motion.span
                    initial={{ y: '105%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.9,
                      delay: 0.15 + index * 0.14,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`block ${
                      index === 1 ? 'italic text-bamboo' : 'text-ivory'
                    }`}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* Animated Subtitle Reveal */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.85,
                delay: 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ivory-muted/90 sm:text-lg lg:mx-0"
            >
              Discover the art of handcrafted bamboo flutes. Every flute tells a
              story, every note creates an emotion.
            </motion.p>

            {/* Functional CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.6,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start"
            >
              <Button
                size="lg"
                variant="primary"
                onClick={() => scrollToSection('collection')}
                className="w-full sm:w-auto"
              >
                Explore Flutes
                <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollToSection('craftsmanship')}
                className="w-full sm:w-auto"
              >
                Discover Our Craft
              </Button>
            </motion.div>

            {/* Subtle Atelier Metadata Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.8 }}
              className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-gold/15 pt-6 text-xs uppercase tracking-[0.18em] text-ivory-muted/70 lg:justify-start"
            >
              <span>3-Year Seasoned Silchar Bamboo</span>
              <span className="hidden h-1 w-1 rounded-full bg-gold/60 sm:inline-block" />
              <span>440 Hz Concert Tuned</span>
            </motion.div>
          </motion.div>

          {/* Right Column: Prominent Interactive 3D Bamboo Bansuri */}
          <motion.div
            style={{ y: stageParallaxY }}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.05, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 relative lg:order-2 lg:col-span-6"
          >
            {/* Warm Golden Radial Halo behind 3D Flute */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="h-64 w-64 rounded-full bg-gold/12 blur-[90px] sm:h-80 sm:w-80" />
            </div>

            <div className="relative h-[300px] w-full sm:h-[380px] lg:h-[520px]">
              <Suspense
                fallback={
                  <div className="flex h-full w-full items-center justify-center">
                    <div className="h-9 w-9 animate-spin rounded-full border-2 border-gold/30 border-t-gold" />
                  </div>
                }
              >
                <LazyHeroCanvas />
              </Suspense>

              {/* Subtle Interactive Hint */}
              <div className="pointer-events-none absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-gold/20 bg-charcoal/65 px-3.5 py-1 text-[10px] uppercase tracking-[0.2em] text-bamboo/85 backdrop-blur-md">
                <Compass className="h-3 w-3 text-gold" strokeWidth={1.6} />
                <span>Move cursor to inspect 3D Bansuri</span>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
