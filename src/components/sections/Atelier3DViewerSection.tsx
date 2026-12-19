import { motion, useReducedMotion } from 'framer-motion';
import {
  Check,
  Compass,
  MessageCircle,
  RotateCcw,
  ShoppingBag,
  ZoomIn,
} from 'lucide-react';
import { lazy, Suspense, useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { BRAND } from '../../data/brand';
import { buildWhatsAppEnquiryUrl } from '../../data/config';
import { FLUTE_COLLECTION } from '../../data/flutes';
import { CAMERA_PRESETS, type HotspotId } from '../three/BansuriViewerModel';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';

const LazyViewerCanvas = lazy(() => import('../three/ViewerCanvas'));

const HOTSPOT_LABELS: Record<Exclude<HotspotId, null>, string> = {
  blowing: 'Inspecting: Blowing Hole (Embouchure)',
  finger: 'Inspecting: Classical Finger Holes',
  node: 'Inspecting: Natural Bamboo Node',
  surface: 'Inspecting: Seasoned Bamboo Surface',
};

/**
 * Interactive 3D Bamboo Flute Viewer section ("CRAFTED BY NATURE"):
 * - Lazy-loaded Three.js / R3F 360° viewer with zoom, presets, and reset
 * - Interactive hover highlights for holes, nodes, and bamboo surface
 * - Integrated product switcher, verified/sample specs, Add to Cart & WhatsApp Enquiry
 */
export function Atelier3DViewerSection() {
  const { addToCart } = useStore();
  const prefersReducedMotion = Boolean(useReducedMotion());

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [activePreset, setActivePreset] = useState(CAMERA_PRESETS[0]);
  const [resetSignal, setResetSignal] = useState(0);
  const [activeHotspot, setActiveHotspot] = useState<HotspotId>(null);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const product = FLUTE_COLLECTION[selectedIndex] ?? FLUTE_COLLECTION[0];

  const handleResetCamera = () => {
    setActivePreset(CAMERA_PRESETS[0]);
    setResetSignal((s) => s + 1);
  };

  const handleAddToCart = () => {
    addToCart(product, 1);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1500);
  };

  const whatsappUrl = buildWhatsAppEnquiryUrl(
    `Hello ${BRAND.name}, I would like to enquire about the ${product.name} (${product.bambooType}).`,
  );

  return (
    <section
      id="atelier-3d"
      className="relative overflow-hidden border-t border-gold/15 bg-gradient-to-b from-charcoal via-forest/55 to-charcoal py-20 sm:py-28"
    >
      {/* Subtle Studio Radial Lighting */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 28% 50%, rgba(197, 164, 109, 0.12) 0%, transparent 55%)',
        }}
      />

      <Container className="relative z-10">
        {/* Product Switcher Bar */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-gold/15 pb-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-2 text-[10px] font-medium uppercase tracking-[0.22em] text-gold">
              Select Instrument:
            </span>
            {FLUTE_COLLECTION.slice(0, 4).map((flute, idx) => (
              <button
                key={flute.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={`rounded-full border px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                  selectedIndex === idx
                    ? 'border-gold bg-gold text-charcoal'
                    : 'border-gold/25 bg-charcoal/60 text-ivory-muted hover:border-gold/55 hover:text-ivory'
                }`}
              >
                {flute.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: 360-Degree Interactive 3D Viewer */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="relative h-[360px] overflow-hidden rounded-2xl border border-gold/25 bg-gradient-to-b from-forest/65 via-charcoal/90 to-charcoal shadow-[0_28px_70px_-18px_rgba(0,0,0,0.75)] sm:h-[460px] lg:h-[520px]">
              {/* Top HUD */}
              <div className="pointer-events-none absolute inset-x-4 top-4 z-10 flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-charcoal/75 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.18em] text-gold backdrop-blur-md">
                  <Compass className="h-3.5 w-3.5" />
                  <span>
                    {activeHotspot
                      ? HOTSPOT_LABELS[activeHotspot]
                      : 'Drag to Rotate 360° · Scroll to Zoom'}
                  </span>
                </div>

                <div className="hidden items-center gap-1.5 rounded-full border border-gold/20 bg-charcoal/70 px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-ivory-muted backdrop-blur-md sm:inline-flex">
                  <ZoomIn className="h-3 w-3 text-gold" />
                  <span>Hover holes &amp; nodes</span>
                </div>
              </div>

              {/* Lazy-loaded 3D Canvas */}
              <Suspense
                fallback={
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-xs uppercase tracking-[0.2em] text-bamboo">
                    <div className="h-8 w-8 animate-spin rounded-full border-2 border-gold/30 border-t-gold" />
                    <span>Preparing 3D Studio...</span>
                  </div>
                }
              >
                <LazyViewerCanvas
                  bambooType={product.bambooType}
                  fallbackImage={product.image}
                  productName={product.name}
                  activePreset={activePreset}
                  resetSignal={resetSignal}
                  reducedMotion={prefersReducedMotion}
                  onHotspotChange={setActiveHotspot}
                />
              </Suspense>

              {/* Bottom Camera Perspective & Reset Controls */}
              <div className="absolute inset-x-4 bottom-4 z-10 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  {CAMERA_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setActivePreset(preset)}
                      className={`rounded-full border px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] backdrop-blur-md transition-colors cursor-pointer ${
                        activePreset.id === preset.id
                          ? 'border-gold bg-gold text-charcoal'
                          : 'border-gold/25 bg-charcoal/75 text-ivory-muted hover:border-gold hover:text-ivory'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleResetCamera}
                  className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-charcoal/80 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-ivory backdrop-blur-md transition-colors hover:border-gold hover:text-gold cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset View
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right: Product Information & Purchase Controls */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <SectionHeader
              eyebrow="3D Studio Inspection"
              title="CRAFTED BY NATURE"
              subtitle="Experience the natural beauty of bamboo craftsmanship through every detail of our flutes."
            />

            <div className="mt-8 rounded-2xl border border-gold/20 bg-charcoal-light/80 p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold">
                  {product.fluteType} Flute · {product.bambooType}
                </span>
                <span className="font-serif text-2xl font-semibold text-bamboo">
                  ₹{product.priceInr.toLocaleString('en-IN')}
                </span>
              </div>

              <h3 className="mt-2 font-serif text-2xl font-medium text-ivory sm:text-3xl">
                {product.name}
              </h3>

              {/* Available Specifications */}
              <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-gold/15 pt-5">
                {product.specifications.map((spec) => (
                  <div key={spec.label}>
                    <dt className="text-[10px] uppercase tracking-[0.16em] text-ivory-muted/60">
                      {spec.label}
                    </dt>
                    <dd className="mt-1 font-serif text-base text-ivory">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* Actions */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button
                  size="md"
                  variant="primary"
                  onClick={handleAddToCart}
                  className="flex-1"
                >
                  {addedFeedback ? (
                    <>
                      <Check className="h-4 w-4" />
                      Added to Bag
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-4 w-4" />
                      Add to Cart
                    </>
                  )}
                </Button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-gold/35 bg-forest/60 px-5 py-3 text-xs font-medium uppercase tracking-[0.14em] text-ivory transition-colors hover:border-gold hover:bg-forest"
                >
                  <MessageCircle className="h-4 w-4 text-gold" />
                  WhatsApp Enquiry
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
