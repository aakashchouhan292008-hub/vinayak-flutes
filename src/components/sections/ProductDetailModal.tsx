import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Check,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { BRAND } from '../../data/brand';
import { buildWhatsAppEnquiryUrl } from '../../data/config';
import { FLUTE_COLLECTION } from '../../data/flutes';
import { Button } from '../ui/Button';

/**
 * Individual Product Detail Page overlay with multi-image gallery,
 * editable sample specifications, quantity selector, WhatsApp enquiry,
 * and related products.
 */
export function ProductDetailModal() {
  const {
    selectedProduct,
    closeProductDetail,
    openProductDetail,
    addToCart,
    toggleWishlist,
    isWishlisted,
  } = useStore();

  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setActiveImage(0);
    setQuantity(1);
    setAddedFeedback(false);
  }, [selectedProduct?.id]);

  useEffect(() => {
    if (!selectedProduct) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeProductDetail();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProduct, closeProductDetail]);

  if (!selectedProduct) return null;

  const relatedProducts = FLUTE_COLLECTION.filter(
    (item) => item.id !== selectedProduct.id,
  ).slice(0, 3);

  const whatsappMessage = `Hello ${BRAND.name}, I would like to enquire about the ${selectedProduct.name}${
    selectedProduct.scale ? ` (${selectedProduct.scale})` : ''
  }.`;
  const whatsappUrl = buildWhatsAppEnquiryUrl(whatsappMessage);

  const handleAddToCart = () => {
    addToCart(selectedProduct, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1600);
  };

  return (
    <AnimatePresence>
      <motion.div
        key="product-detail-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 overflow-y-auto bg-charcoal/95 backdrop-blur-xl"
      >
        <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-12 lg:py-12">
          {/* Top Bar */}
          <div className="flex items-center justify-between border-b border-gold/15 pb-5">
            <button
              type="button"
              onClick={closeProductDetail}
              className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-ivory-muted transition-colors hover:text-gold cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Catalogue
            </button>
            <button
              type="button"
              aria-label="Close product detail"
              onClick={closeProductDetail}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/25 text-ivory-muted hover:border-gold hover:text-gold cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Main Product Detail Grid */}
          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left: Image Gallery */}
            <div className="lg:col-span-7">
              <motion.div
                key={selectedProduct.gallery[activeImage]}
                initial={{ opacity: 0.6, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
                className="aspect-[16/11] overflow-hidden rounded-2xl border border-gold/20 bg-charcoal-light"
              >
                <img
                  src={
                    selectedProduct.gallery[activeImage] ?? selectedProduct.image
                  }
                  alt={selectedProduct.name}
                  className="h-full w-full object-cover"
                />
              </motion.div>

              <div className="mt-4 grid grid-cols-3 gap-3 sm:gap-4">
                {selectedProduct.gallery.map((imgUrl, idx) => (
                  <button
                    key={`${imgUrl}-${idx}`}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    className={`aspect-[16/10] overflow-hidden rounded-xl border transition-all cursor-pointer ${
                      activeImage === idx
                        ? 'border-gold ring-2 ring-gold/30'
                        : 'border-gold/15 opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt={`${selectedProduct.name} view ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Info, Specs & Actions */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 text-xs uppercase tracking-[0.2em] text-gold">
                  <span>{selectedProduct.fluteType} Flute</span>
                  <span className="text-gold/40">·</span>
                  <span>{selectedProduct.bambooType}</span>
                </div>

                <h1 className="mt-3 font-serif text-3xl font-medium text-ivory sm:text-4xl lg:text-5xl">
                  {selectedProduct.name}
                </h1>

                <div className="mt-4 flex items-center gap-4">
                  <span className="font-serif text-3xl font-semibold text-bamboo">
                    ₹{selectedProduct.priceInr.toLocaleString('en-IN')}
                  </span>
                  <span className="rounded-full border border-gold/30 bg-forest/60 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-ivory">
                    {selectedProduct.availability}
                  </span>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-ivory-muted/90 sm:text-base">
                  {selectedProduct.fullDescription}
                </p>

                {/* Available Specifications */}
                <div className="mt-7 rounded-2xl border border-gold/15 bg-forest/30 p-5">
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold">
                    Available Specifications
                  </p>
                  <dl className="mt-4 grid grid-cols-2 gap-4">
                    {selectedProduct.specifications.map((spec) => (
                      <div key={spec.label}>
                        <dt className="text-[10px] uppercase tracking-[0.16em] text-ivory-muted/60">
                          {spec.label}
                        </dt>
                        <dd className="mt-1 font-serif text-lg text-ivory">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              {/* Quantity & Purchase Controls */}
              <div className="mt-8 space-y-4 border-t border-gold/15 pt-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.18em] text-ivory-muted">
                    Quantity
                  </span>
                  <div className="inline-flex items-center gap-4 rounded-full border border-gold/30 bg-charcoal-light px-4 py-2">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="text-ivory-muted hover:text-gold cursor-pointer"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="min-w-6 text-center text-sm font-medium text-ivory">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => setQuantity((q) => q + 1)}
                      className="text-ivory-muted hover:text-gold cursor-pointer"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button
                    size="lg"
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
                  <button
                    type="button"
                    aria-label="Toggle wishlist"
                    onClick={() => toggleWishlist(selectedProduct.id)}
                    className={`inline-flex h-13 w-13 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                      isWishlisted(selectedProduct.id)
                        ? 'border-gold bg-gold text-charcoal'
                        : 'border-gold/35 text-ivory hover:border-gold hover:text-gold'
                    }`}
                  >
                    <Heart
                      className="h-5 w-5"
                      fill={
                        isWishlisted(selectedProduct.id) ? 'currentColor' : 'none'
                      }
                    />
                  </button>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-gold/35 bg-forest/55 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-ivory transition-colors hover:border-gold hover:bg-forest"
                >
                  <MessageCircle className="h-4 w-4 text-gold" />
                  Enquire on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Related Products */}
          <div className="mt-16 border-t border-gold/15 pt-12">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-gold">
              You May Also Explore
            </p>
            <h2 className="mt-2 font-serif text-2xl font-medium text-ivory sm:text-3xl">
              Related Flutes
            </h2>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProducts.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => openProductDetail(rel)}
                  className="group flex items-center gap-4 rounded-2xl border border-gold/15 bg-charcoal-light/80 p-4 text-left transition-colors hover:border-gold/50 cursor-pointer"
                >
                  <img
                    src={rel.image}
                    alt={rel.name}
                    className="h-20 w-24 rounded-xl object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-gold">
                      {rel.fluteType} · {rel.bambooType}
                    </p>
                    <h3 className="mt-1 font-serif text-lg text-ivory group-hover:text-bamboo">
                      {rel.name}
                    </h3>
                    <p className="mt-1 text-sm text-ivory-muted">
                      ₹{rel.priceInr.toLocaleString('en-IN')}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
