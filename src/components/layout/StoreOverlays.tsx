import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle2,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { buildWhatsAppOrderUrl, formatInr } from '../../data/config';
import { FLUTE_COLLECTION } from '../../data/flutes';
import { Button } from '../ui/Button';

type CartStep = 'bag' | 'order-form';

interface FormErrors {
  fullName?: string;
  phone?: string;
  address?: string;
}

/**
 * Interactive Cart Drawer (with Customer Details & WhatsApp Ordering),
 * Wishlist Drawer, and Search Overlay triggered from the Navbar & Product UI.
 */
export function StoreOverlays() {
  const {
    activeOverlay,
    closeOverlay,
    cartItems,
    cartCount,
    cartSubtotalInr,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    wishlistProducts,
    toggleWishlist,
    isWishlisted,
    openProductDetail,
  } = useStore();

  const [query, setQuery] = useState('');
  const [cartStep, setCartStep] = useState<CartStep>('bag');

  // Customer order form state
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [whatsappLaunched, setWhatsappLaunched] = useState(false);

  useEffect(() => {
    if (activeOverlay !== 'cart') {
      setCartStep('bag');
      setWhatsappLaunched(false);
    }
    document.body.style.overflow = activeOverlay !== 'none' ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeOverlay]);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FLUTE_COLLECTION;
    return FLUTE_COLLECTION.filter(
      (flute) =>
        flute.name.toLowerCase().includes(q) ||
        (flute.scale?.toLowerCase().includes(q) ?? false) ||
        flute.fluteType.toLowerCase().includes(q) ||
        flute.bambooType.toLowerCase().includes(q),
    );
  }, [query]);

  const validateForm = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const digitCount = phone.replace(/\D/g, '').length;
    if (digitCount < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!address.trim()) {
      nextErrors.address = 'Please enter your delivery address.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleOrderOnWhatsApp = () => {
    if (cartItems.length === 0) return;
    if (!validateForm()) return;

    const url = buildWhatsAppOrderUrl(
      { fullName, phone, address, notes },
      cartItems,
      cartSubtotalInr,
    );
    window.open(url, '_blank', 'noopener,noreferrer');
    setWhatsappLaunched(true);
  };

  const handleContinueShopping = () => {
    closeOverlay();
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {activeOverlay !== 'none' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={closeOverlay}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm"
        />
      )}

      {/* Search Overlay */}
      {activeOverlay === 'search' && (
        <motion.div
          key="search-overlay"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          role="dialog"
          aria-label="Search Vinayak Flutes"
          className="fixed inset-x-4 top-20 z-50 mx-auto max-w-2xl rounded-2xl border border-gold/25 bg-gradient-to-b from-forest/98 to-charcoal/98 p-6 shadow-2xl backdrop-blur-2xl sm:p-8"
        >
          <div className="flex items-center justify-between border-b border-gold/15 pb-4">
            <div className="flex flex-1 items-center gap-3">
              <Search className="h-5 w-5 text-gold" strokeWidth={1.6} />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by flute name, scale, or bamboo type..."
                className="w-full bg-transparent text-sm text-ivory placeholder:text-ivory-muted/50 focus:outline-none sm:text-base"
              />
            </div>
            <button
              type="button"
              aria-label="Close search"
              onClick={closeOverlay}
              className="ml-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/20 text-ivory-muted hover:text-gold cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-5 max-h-[55vh] space-y-3 overflow-y-auto pr-1">
            {searchResults.length === 0 ? (
              <p className="py-8 text-center text-sm text-ivory-muted/70">
                No flutes matched &ldquo;{query}&rdquo;.
              </p>
            ) : (
              searchResults.map((flute) => (
                <div
                  key={flute.id}
                  className="flex items-center justify-between gap-4 rounded-xl border border-gold/15 bg-charcoal/65 p-3.5 transition-colors hover:border-gold/40"
                >
                  <button
                    type="button"
                    onClick={() => openProductDetail(flute)}
                    className="flex flex-1 items-center gap-4 text-left cursor-pointer"
                  >
                    <img
                      src={flute.image}
                      alt={flute.name}
                      className="h-14 w-20 rounded-lg object-cover"
                    />
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.18em] text-gold">
                        {flute.fluteType} · {flute.bambooType}
                      </p>
                      <h4 className="font-serif text-lg text-ivory">
                        {flute.name}
                      </h4>
                      <p className="text-xs text-ivory-muted/75">
                        {formatInr(flute.priceInr)}
                      </p>
                    </div>
                  </button>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Toggle wishlist"
                      onClick={() => toggleWishlist(flute.id)}
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                        isWishlisted(flute.id)
                          ? 'border-gold bg-gold/15 text-gold'
                          : 'border-gold/20 text-ivory-muted hover:text-gold'
                      }`}
                    >
                      <Heart
                        className="h-4 w-4"
                        fill={isWishlisted(flute.id) ? 'currentColor' : 'none'}
                      />
                    </button>
                    <Button
                      size="sm"
                      variant="primary"
                      onClick={() => addToCart(flute)}
                    >
                      Add
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </motion.div>
      )}

      {/* Wishlist Slide-In Drawer */}
      {activeOverlay === 'wishlist' && (
        <motion.aside
          key="wishlist-drawer"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Wishlist Drawer"
          className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-gold/25 bg-gradient-to-b from-forest via-forest/95 to-charcoal p-6 shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-gold/20 pb-5">
            <div className="flex items-center gap-2.5">
              <Heart className="h-5 w-5 text-gold" strokeWidth={1.6} />
              <h2 className="font-serif text-2xl text-ivory">
                Wishlist ({wishlistProducts.length})
              </h2>
            </div>
            <button
              type="button"
              aria-label="Close wishlist"
              onClick={closeOverlay}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/25 text-ivory-muted hover:text-gold cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-6 flex-1 space-y-4 overflow-y-auto pr-1">
            {wishlistProducts.length === 0 ? (
              <div className="py-16 text-center">
                <p className="font-serif text-xl text-ivory">
                  Your wishlist is empty
                </p>
                <p className="mt-2 text-sm text-ivory-muted/75">
                  Save your preferred Bansuri flutes to compare and revisit.
                </p>
                <Button
                  variant="outline"
                  size="md"
                  className="mt-6"
                  onClick={handleContinueShopping}
                >
                  Explore Flutes
                </Button>
              </div>
            ) : (
              wishlistProducts.map((flute) => (
                <motion.div
                  layout
                  key={flute.id}
                  className="flex gap-4 rounded-xl border border-gold/20 bg-charcoal/65 p-4"
                >
                  <img
                    src={flute.image}
                    alt={flute.name}
                    className="h-20 w-24 rounded-lg object-cover"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.18em] text-gold">
                        {flute.fluteType} · {flute.bambooType}
                      </p>
                      <h3 className="font-serif text-lg text-ivory">
                        {flute.name}
                      </h3>
                      <p className="mt-1 text-xs text-bamboo">
                        {formatInr(flute.priceInr)}
                      </p>
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="primary"
                        onClick={() => addToCart(flute)}
                      >
                        Add to Cart
                      </Button>
                      <button
                        type="button"
                        aria-label="Remove from wishlist"
                        onClick={() => toggleWishlist(flute.id)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-gold/25 text-ivory-muted hover:text-gold cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </motion.aside>
      )}

      {/* Shopping Cart & WhatsApp Order Drawer */}
      {activeOverlay === 'cart' && (
        <motion.aside
          key="cart-drawer"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Shopping Bag Drawer"
          className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-gold/25 bg-gradient-to-b from-forest via-forest/95 to-charcoal p-6 shadow-2xl"
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between border-b border-gold/20 pb-5">
            <div className="flex items-center gap-2.5">
              {cartStep === 'order-form' ? (
                <button
                  type="button"
                  aria-label="Back to cart"
                  onClick={() => setCartStep('bag')}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-gold/25 text-ivory-muted hover:text-gold cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
              ) : (
                <ShoppingBag className="h-5 w-5 text-gold" strokeWidth={1.6} />
              )}
              <div>
                <h2 className="font-serif text-2xl text-ivory">
                  {cartStep === 'bag' ? 'Shopping Bag' : 'Order Details'}
                </h2>
                <p className="text-[10px] uppercase tracking-[0.18em] text-gold">
                  {cartCount} {cartCount === 1 ? 'Item' : 'Items'} Selected
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {cartStep === 'bag' && cartItems.length > 0 && (
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-[10px] uppercase tracking-[0.16em] text-ivory-muted/75 underline-offset-4 hover:text-gold hover:underline cursor-pointer"
                >
                  Clear Cart
                </button>
              )}
              <button
                type="button"
                aria-label="Close shopping bag"
                onClick={closeOverlay}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/25 text-ivory-muted hover:text-gold cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Drawer Body */}
          {cartStep === 'bag' ? (
            <>
              <div className="mt-6 flex-1 space-y-4 overflow-y-auto pr-1">
                {cartItems.length === 0 ? (
                  <div className="py-16 text-center">
                    <p className="font-serif text-2xl text-ivory">
                      Your bag is currently empty
                    </p>
                    <p className="mt-2 text-sm text-ivory-muted/75">
                      Explore our handcrafted bamboo Bansuri collection to
                      begin.
                    </p>
                    <Button
                      variant="outline"
                      size="md"
                      className="mt-6"
                      onClick={handleContinueShopping}
                    >
                      Continue Shopping
                    </Button>
                  </div>
                ) : (
                  <AnimatePresence initial={false}>
                    {cartItems.map(({ product, quantity }) => {
                      const lineTotal = product.priceInr * quantity;
                      return (
                        <motion.div
                          layout
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: 40 }}
                          transition={{ duration: 0.25 }}
                          key={product.id}
                          className="flex gap-4 rounded-xl border border-gold/20 bg-charcoal/65 p-4"
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            className="h-20 w-24 shrink-0 rounded-lg object-cover"
                          />
                          <div className="flex flex-1 flex-col justify-between">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <p className="text-[10px] uppercase tracking-[0.16em] text-gold">
                                  {product.fluteType} · {product.bambooType}
                                </p>
                                <h3 className="font-serif text-lg leading-snug text-ivory">
                                  {product.name}
                                </h3>
                                <p className="mt-0.5 text-[11px] text-ivory-muted/75">
                                  Unit: {formatInr(product.priceInr)}
                                </p>
                              </div>
                              <button
                                type="button"
                                aria-label="Remove item"
                                onClick={() => removeFromCart(product.id)}
                                className="text-ivory-muted/60 hover:text-gold cursor-pointer"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>

                            <div className="mt-3 flex items-center justify-between">
                              <div className="inline-flex items-center gap-2.5 rounded-full border border-gold/30 bg-forest/40 px-2.5 py-1">
                                <button
                                  type="button"
                                  aria-label="Decrease quantity"
                                  onClick={() => updateQuantity(product.id, -1)}
                                  className="text-ivory-muted hover:text-gold cursor-pointer"
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <motion.span
                                  key={quantity}
                                  initial={{ scale: 0.85, opacity: 0.6 }}
                                  animate={{ scale: 1, opacity: 1 }}
                                  className="min-w-4 text-center text-xs font-medium text-ivory"
                                >
                                  {quantity}
                                </motion.span>
                                <button
                                  type="button"
                                  aria-label="Increase quantity"
                                  onClick={() => updateQuantity(product.id, 1)}
                                  className="text-ivory-muted hover:text-gold cursor-pointer"
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>

                              <span className="font-serif text-lg font-semibold text-bamboo">
                                {formatInr(lineTotal)}
                              </span>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                )}
              </div>

              {cartItems.length > 0 && (
                <div className="mt-4 border-t border-gold/20 pt-5">
                  <div className="flex items-center justify-between text-xs uppercase tracking-[0.16em] text-ivory-muted">
                    <span>Total Quantity</span>
                    <span>{cartCount}</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-sm uppercase tracking-[0.16em] text-ivory-muted">
                      Subtotal
                    </span>
                    <span className="font-serif text-2xl font-semibold text-ivory">
                      {formatInr(cartSubtotalInr)}
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Button
                      variant="outline"
                      size="md"
                      onClick={handleContinueShopping}
                      className="w-full"
                    >
                      Continue Shopping
                    </Button>
                    <Button
                      variant="primary"
                      size="md"
                      onClick={() => setCartStep('order-form')}
                      className="w-full"
                    >
                      Proceed to Order
                    </Button>
                  </div>
                </div>
              )}
            </>
          ) : (
            /* Customer Details Form & WhatsApp Order */
            <div className="mt-5 flex flex-1 flex-col justify-between overflow-y-auto pr-1">
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="vf-customer-name"
                    className="block text-[11px] font-medium uppercase tracking-[0.16em] text-gold"
                  >
                    Full Name *
                  </label>
                  <input
                    id="vf-customer-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName)
                        setErrors((prev) => ({ ...prev, fullName: undefined }));
                    }}
                    placeholder="Enter your full name"
                    className="mt-1.5 w-full rounded-xl border border-gold/25 bg-charcoal/70 px-4 py-2.5 text-sm text-ivory placeholder:text-ivory-muted/45 focus:border-gold focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-bamboo">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="vf-customer-phone"
                    className="block text-[11px] font-medium uppercase tracking-[0.16em] text-gold"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="vf-customer-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone)
                        setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    placeholder="e.g. +91 98XXXXXXXX"
                    className="mt-1.5 w-full rounded-xl border border-gold/25 bg-charcoal/70 px-4 py-2.5 text-sm text-ivory placeholder:text-ivory-muted/45 focus:border-gold focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-bamboo">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="vf-customer-address"
                    className="block text-[11px] font-medium uppercase tracking-[0.16em] text-gold"
                  >
                    Delivery Address *
                  </label>
                  <textarea
                    id="vf-customer-address"
                    rows={3}
                    value={address}
                    onChange={(e) => {
                      setAddress(e.target.value);
                      if (errors.address)
                        setErrors((prev) => ({ ...prev, address: undefined }));
                    }}
                    placeholder="Street, city, state, postal code"
                    className="mt-1.5 w-full rounded-xl border border-gold/25 bg-charcoal/70 px-4 py-2.5 text-sm text-ivory placeholder:text-ivory-muted/45 focus:border-gold focus:outline-none"
                  />
                  {errors.address && (
                    <p className="mt-1 text-xs text-bamboo">
                      {errors.address}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="vf-order-notes"
                    className="block text-[11px] font-medium uppercase tracking-[0.16em] text-ivory-muted"
                  >
                    Order Notes (Optional)
                  </label>
                  <input
                    id="vf-order-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Preferred scale, tuning, or delivery notes"
                    className="mt-1.5 w-full rounded-xl border border-gold/20 bg-charcoal/70 px-4 py-2.5 text-sm text-ivory placeholder:text-ivory-muted/45 focus:border-gold focus:outline-none"
                  />
                </div>

                {/* Order Summary Box */}
                <div className="rounded-xl border border-gold/20 bg-charcoal/60 p-4 text-xs">
                  <div className="flex justify-between text-ivory-muted">
                    <span>Items ({cartCount})</span>
                    <span>{formatInr(cartSubtotalInr)}</span>
                  </div>
                  <div className="mt-2 flex justify-between border-t border-gold/15 pt-2 font-serif text-lg text-ivory">
                    <span>Grand Total</span>
                    <span className="text-bamboo">
                      {formatInr(cartSubtotalInr)}
                    </span>
                  </div>
                </div>

                {whatsappLaunched && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-start gap-2.5 rounded-xl border border-gold/40 bg-forest/70 p-3.5 text-xs leading-relaxed text-ivory"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    <span>
                      WhatsApp has been opened with your formatted order
                      details. Please send the message in WhatsApp to complete
                      your enquiry.
                    </span>
                  </motion.div>
                )}
              </div>

              <div className="mt-6 border-t border-gold/20 pt-4">
                <Button
                  size="lg"
                  variant="primary"
                  onClick={handleOrderOnWhatsApp}
                  className="w-full"
                >
                  <MessageCircle className="h-4 w-4" />
                  ORDER ON WHATSAPP
                </Button>
              </div>
            </div>
          )}
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
