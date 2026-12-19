import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  Heart,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { BRAND, NAV_ITEMS, SHOP_DROPDOWN_ITEMS } from '../../data/brand';
import { Container } from '../ui/Container';

function scrollToHref(href: string) {
  if (href === '#home' || href === '#') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  const id = href.replace('#', '');
  const target = document.getElementById(id);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/**
 * Minimal horizontal bamboo Bansuri emblem in Antique Gold.
 */
function FluteBrandMark() {
  return (
    <svg
      width="34"
      height="14"
      viewBox="0 0 34 14"
      fill="none"
      aria-hidden="true"
      className="shrink-0 text-gold transition-transform duration-300 group-hover:scale-105"
    >
      <rect
        x="1"
        y="4.5"
        width="32"
        height="5"
        rx="2.5"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <line x1="6.5" y1="4.5" x2="6.5" y2="9.5" stroke="currentColor" strokeWidth="1.2" />
      <line x1="27.5" y1="4.5" x2="27.5" y2="9.5" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="11.5" cy="7" r="0.9" fill="currentColor" />
      <circle cx="16.5" cy="7" r="0.85" fill="currentColor" />
      <circle cx="20" cy="7" r="0.85" fill="currentColor" />
      <circle cx="23.5" cy="7" r="0.85" fill="currentColor" />
    </svg>
  );
}

/**
 * Animated hamburger-to-close icon using Framer Motion.
 */
function AnimatedMenuIcon({ open }: { open: boolean }) {
  return (
    <div className="relative flex h-4 w-5 flex-col justify-between">
      <motion.span
        animate={open ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="block h-[1.5px] w-full origin-center rounded-full bg-ivory"
      />
      <motion.span
        animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.2 }}
        className="block h-[1.5px] w-4 rounded-full bg-gold"
      />
      <motion.span
        animate={open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="block h-[1.5px] w-full origin-center rounded-full bg-ivory"
      />
    </div>
  );
}

/**
 * Sticky luxury navigation bar with transparent-to-solid scroll transition,
 * animated link underlines, Shop dropdown, live cart/wishlist triggers,
 * and slide-in mobile drawer.
 */
export function Navbar() {
  const { cartCount, wishlistIds, openOverlay, setSelectedShopCategory } =
    useStore();
  const [scrolled, setScrolled] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileShopOpen, setMobileShopOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    setShopOpen(false);
    scrollToHref(href);
  };

  const handleShopCategorySelect = (label: string, href: string) => {
    setSelectedShopCategory(label);
    setShopOpen(false);
    setMobileOpen(false);
    scrollToHref(href);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-gold/20 bg-gradient-to-r from-charcoal/95 via-forest/90 to-charcoal/95 py-3.5 backdrop-blur-xl shadow-[0_14px_45px_-12px_rgba(0,0,0,0.75)]'
            : 'border-b border-transparent bg-gradient-to-b from-charcoal/80 via-forest/30 to-transparent py-5 backdrop-blur-[2px]'
        }`}
      >
        <Container className="flex items-center justify-between gap-4">
          {/* Left: Brand Logo & Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="group flex items-center gap-3 focus:outline-none"
            aria-label={`${BRAND.name} Home`}
          >
            <FluteBrandMark />
            <div className="flex flex-col">
              <span className="font-serif text-lg font-semibold tracking-[0.2em] text-ivory transition-colors duration-300 group-hover:text-gold sm:text-xl">
                {BRAND.name}
              </span>
              <span className="text-[9px] uppercase tracking-[0.28em] text-gold/80">
                Assam Bamboo Atelier
              </span>
            </div>
          </a>

          {/* Center: Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 lg:flex xl:gap-9"
          >
            {NAV_ITEMS.map((item) =>
              item.hasDropdown ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setShopOpen(true)}
                  onMouseLeave={() => setShopOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setShopOpen((prev) => !prev)}
                    aria-expanded={shopOpen}
                    className="group relative inline-flex items-center gap-1.5 py-2 text-xs font-medium uppercase tracking-[0.18em] text-ivory-muted transition-colors duration-300 hover:text-gold cursor-pointer"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 text-gold/80 transition-transform duration-300 ${
                        shopOpen ? 'rotate-180 text-gold' : ''
                      }`}
                      strokeWidth={1.7}
                    />
                    <span className="absolute bottom-0.5 left-0 h-[1px] w-full origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100" />
                  </button>

                  {/* Shop Dropdown Menu */}
                  <AnimatePresence>
                    {shopOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-1/2 top-full z-50 mt-2 w-[320px] -translate-x-1/2 rounded-2xl border border-gold/25 bg-gradient-to-b from-charcoal/95 to-forest/95 p-3 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.8)] backdrop-blur-2xl"
                      >
                        <div className="mb-2 border-b border-gold/15 px-3 pb-2">
                          <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-gold">
                            Bansuri Categories &amp; Bamboo
                          </p>
                        </div>
                        <div className="grid gap-1">
                          {SHOP_DROPDOWN_ITEMS.map((sub) => (
                            <a
                              key={sub.label}
                              href={sub.href}
                              onClick={(e) => {
                                e.preventDefault();
                                handleShopCategorySelect(sub.label, sub.href);
                              }}
                              className="group/item flex items-center justify-between rounded-xl px-3 py-2.5 transition-colors duration-200 hover:bg-gold/10"
                            >
                              <div>
                                <p className="text-xs font-medium uppercase tracking-[0.14em] text-ivory transition-colors group-hover/item:text-gold">
                                  {sub.label}
                                </p>
                                <p className="mt-0.5 text-[11px] text-ivory-muted/65">
                                  {sub.subtitle}
                                </p>
                              </div>
                              <span className="h-1.5 w-1.5 rounded-full bg-gold/0 transition-colors group-hover/item:bg-gold" />
                            </a>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className="group relative py-2 text-xs font-medium uppercase tracking-[0.18em] text-ivory-muted transition-colors duration-300 hover:text-gold"
                >
                  {item.label}
                  <span className="absolute bottom-0.5 left-0 h-[1px] w-full origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              ),
            )}
          </nav>

          {/* Right: Search, Wishlist, Shopping Bag & Mobile Toggle */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <motion.button
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.95 }}
              type="button"
              aria-label="Search flutes"
              onClick={() => openOverlay('search')}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/25 bg-forest/35 text-ivory-muted transition-colors duration-300 hover:border-gold hover:text-gold cursor-pointer"
            >
              <Search className="h-4 w-4" strokeWidth={1.6} />
            </motion.button>

            <motion.button
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.95 }}
              type="button"
              aria-label="Open wishlist"
              onClick={() => openOverlay('wishlist')}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/25 bg-forest/35 text-ivory-muted transition-colors duration-300 hover:border-gold hover:text-gold cursor-pointer"
            >
              <Heart className="h-4 w-4" strokeWidth={1.6} />
              {wishlistIds.length > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-bamboo text-[10px] font-semibold text-charcoal">
                  {wishlistIds.length}
                </span>
              )}
            </motion.button>

            <motion.button
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.95 }}
              type="button"
              aria-label="Open shopping bag"
              onClick={() => openOverlay('cart')}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-forest/45 text-ivory transition-colors duration-300 hover:border-gold hover:text-gold cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" strokeWidth={1.6} />
              <motion.span
                key={cartCount}
                initial={{ scale: 0.75 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.25 }}
                className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-semibold text-charcoal"
              >
                {cartCount}
              </motion.span>
            </motion.button>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-forest/45 text-ivory transition-colors hover:border-gold lg:hidden cursor-pointer"
            >
              <AnimatedMenuIcon open={mobileOpen} />
            </button>
          </div>
        </Container>
      </header>

      {/* Mobile Slide-In Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm lg:hidden"
            />

            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Mobile Navigation"
              className="fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col border-l border-gold/25 bg-gradient-to-b from-charcoal via-charcoal to-forest/95 p-6 shadow-2xl lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-gold/15 pb-5">
                <div className="flex items-center gap-2.5">
                  <FluteBrandMark />
                  <span className="font-serif text-lg font-semibold tracking-[0.18em] text-ivory">
                    {BRAND.name}
                  </span>
                </div>
                <button
                  type="button"
                  aria-label="Close mobile menu"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/25 text-ivory-muted hover:text-gold cursor-pointer"
                >
                  <X className="h-4 w-4" strokeWidth={1.6} />
                </button>
              </div>

              <nav className="mt-6 flex-1 space-y-2 overflow-y-auto pr-1">
                {NAV_ITEMS.map((item) =>
                  item.hasDropdown ? (
                    <div
                      key={item.label}
                      className="border-b border-gold/10 pb-2"
                    >
                      <button
                        type="button"
                        onClick={() => setMobileShopOpen((prev) => !prev)}
                        className="flex w-full items-center justify-between py-3 text-left text-sm font-medium uppercase tracking-[0.2em] text-ivory hover:text-gold cursor-pointer"
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`h-4 w-4 text-gold transition-transform duration-300 ${
                            mobileShopOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence>
                        {mobileShopOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden pl-3"
                          >
                            <div className="space-y-1 pb-3">
                              {SHOP_DROPDOWN_ITEMS.map((sub) => (
                                <a
                                  key={sub.label}
                                  href={sub.href}
                                  onClick={(e) => {
                                    e.preventDefault();
                                    handleShopCategorySelect(sub.label, sub.href);
                                  }}
                                  className="block rounded-lg px-3 py-2 text-xs uppercase tracking-[0.16em] text-ivory-muted hover:bg-gold/10 hover:text-gold"
                                >
                                  {sub.label}
                                </a>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.href);
                      }}
                      className="block border-b border-gold/10 py-3.5 text-sm font-medium uppercase tracking-[0.2em] text-ivory-muted transition-colors hover:text-gold"
                    >
                      {item.label}
                    </a>
                  ),
                )}
              </nav>

              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-gold/15 pt-5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openOverlay('search');
                  }}
                  className="flex items-center justify-center gap-2 rounded-full border border-gold/30 py-2.5 text-xs uppercase tracking-[0.16em] text-ivory-muted hover:border-gold hover:text-gold cursor-pointer"
                >
                  <Search className="h-3.5 w-3.5" />
                  Search
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openOverlay('wishlist');
                  }}
                  className="flex items-center justify-center gap-2 rounded-full border border-gold/30 py-2.5 text-xs uppercase tracking-[0.16em] text-ivory-muted hover:border-gold hover:text-gold cursor-pointer"
                >
                  <Heart className="h-3.5 w-3.5" />
                  Wishlist ({wishlistIds.length})
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
