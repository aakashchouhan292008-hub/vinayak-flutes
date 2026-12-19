import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { FLUTE_COLLECTION } from '../../data/flutes';
import type {
  AvailabilityStatus,
  BambooType,
  FluteCategory,
} from '../../types/flute';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { ProductCard } from '../ui/ProductCard';
import { SectionHeader } from '../ui/SectionHeader';

type PriceRangeFilter = 'All' | 'Under ₹6,000' | '₹6,000 – ₹10,000' | 'Above ₹10,000';
type SortOption = 'newest' | 'price-asc' | 'price-desc';

const FLUTE_TYPE_OPTIONS: Array<'All' | FluteCategory> = [
  'All',
  'Natural',
  'Middle',
  'Sharp',
  'Other',
];

const BAMBOO_TYPE_OPTIONS: Array<'All' | BambooType> = [
  'All',
  'Fry Bamboo',
  'Natural Bamboo',
  'Assam Bamboo',
];

const PRICE_RANGE_OPTIONS: PriceRangeFilter[] = [
  'All',
  'Under ₹6,000',
  '₹6,000 – ₹10,000',
  'Above ₹10,000',
];

const AVAILABILITY_OPTIONS: Array<'All' | AvailabilityStatus> = [
  'All',
  'In Stock',
  'Made to Order',
];

/**
 * Full-featured Product Showcase section with multi-criteria filtering,
 * search, sorting, 3D-tilt product cards, and deep integration with
 * CollectionsSection and Navbar Shop dropdown.
 */
export function ProductShowcaseSection() {
  const {
    selectedShopCategory,
    setSelectedShopCategory,
    addToCart,
    toggleWishlist,
    isWishlisted,
    openProductDetail,
  } = useStore();

  const [fluteType, setFluteType] = useState<'All' | FluteCategory>('All');
  const [bambooType, setBambooType] = useState<'All' | BambooType>('All');
  const [priceRange, setPriceRange] = useState<PriceRangeFilter>('All');
  const [availability, setAvailability] = useState<'All' | AvailabilityStatus>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('newest');

  // Sync incoming category selection from CategoryCard or Navbar Shop dropdown
  useEffect(() => {
    if (!selectedShopCategory) return;
    const key = selectedShopCategory.toLowerCase();

    if (key.includes('natural flutes')) {
      setFluteType('Natural');
      setBambooType('All');
    } else if (key.includes('middle')) {
      setFluteType('Middle');
      setBambooType('All');
    } else if (key.includes('sharp')) {
      setFluteType('Sharp');
      setBambooType('All');
    } else if (key.includes('other')) {
      setFluteType('Other');
      setBambooType('All');
    } else if (key.includes('fry')) {
      setFluteType('All');
      setBambooType('Fry Bamboo');
    } else if (key.includes('natural bamboo')) {
      setFluteType('All');
      setBambooType('Natural Bamboo');
    } else if (key.includes('assam')) {
      setFluteType('All');
      setBambooType('Assam Bamboo');
    }
  }, [selectedShopCategory]);

  const clearFilters = () => {
    setFluteType('All');
    setBambooType('All');
    setPriceRange('All');
    setAvailability('All');
    setSearchQuery('');
    setSortBy('newest');
    setSelectedShopCategory(null);
  };

  const hasActiveFilters =
    fluteType !== 'All' ||
    bambooType !== 'All' ||
    priceRange !== 'All' ||
    availability !== 'All' ||
    searchQuery.trim() !== '';

  const filteredAndSorted = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = FLUTE_COLLECTION.filter((flute) => {
      if (fluteType !== 'All' && flute.fluteType !== fluteType) return false;
      if (bambooType !== 'All' && flute.bambooType !== bambooType) return false;
      if (availability !== 'All' && flute.availability !== availability)
        return false;

      if (priceRange === 'Under ₹6,000' && flute.priceInr >= 6000) return false;
      if (
        priceRange === '₹6,000 – ₹10,000' &&
        (flute.priceInr < 6000 || flute.priceInr > 10000)
      )
        return false;
      if (priceRange === 'Above ₹10,000' && flute.priceInr <= 10000)
        return false;

      if (q) {
        const matchesName = flute.name.toLowerCase().includes(q);
        const matchesType = flute.fluteType.toLowerCase().includes(q);
        const matchesBamboo = flute.bambooType.toLowerCase().includes(q);
        if (!matchesName && !matchesType && !matchesBamboo) return false;
      }

      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'price-asc') return a.priceInr - b.priceInr;
      if (sortBy === 'price-desc') return b.priceInr - a.priceInr;
      return b.arrivalOrder - a.arrivalOrder;
    });
  }, [fluteType, bambooType, priceRange, availability, searchQuery, sortBy]);

  return (
    <section
      id="products"
      className="border-t border-gold/15 bg-gradient-to-b from-charcoal via-forest/25 to-charcoal py-20 sm:py-28"
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="Curated Catalogue"
            title="FIND YOUR PERFECT FLUTE"
            subtitle="Explore our collection of carefully crafted bamboo flutes."
          />
          {hasActiveFilters && (
            <Button variant="outline" size="sm" onClick={clearFilters}>
              <RotateCcw className="h-3.5 w-3.5" />
              Clear Filters
            </Button>
          )}
        </div>

        {/* Search, Sort & Filter Toolbar */}
        <div className="mt-12 rounded-2xl border border-gold/20 bg-charcoal-light/70 p-5 backdrop-blur-md sm:p-6">
          <div className="grid gap-4 lg:grid-cols-12">
            {/* Search Input */}
            <div className="relative lg:col-span-5">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gold" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by flute name or type..."
                aria-label="Search flutes by name or type"
                className="w-full rounded-full border border-gold/25 bg-charcoal/80 py-2.5 pl-11 pr-4 text-sm text-ivory placeholder:text-ivory-muted/50 focus:border-gold focus:outline-none"
              />
            </div>

            {/* Sort Select */}
            <div className="flex items-center gap-3 lg:col-span-3">
              <SlidersHorizontal className="h-4 w-4 shrink-0 text-gold" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort products"
                className="w-full rounded-full border border-gold/25 bg-charcoal/80 px-4 py-2.5 text-xs uppercase tracking-[0.14em] text-ivory focus:border-gold focus:outline-none cursor-pointer"
              >
                <option value="newest">Sort: Newest Arrivals</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>

            {/* Price Range & Availability */}
            <div className="grid grid-cols-2 gap-3 lg:col-span-4">
              <select
                value={priceRange}
                onChange={(e) =>
                  setPriceRange(e.target.value as PriceRangeFilter)
                }
                aria-label="Filter by price range"
                className="w-full rounded-full border border-gold/25 bg-charcoal/80 px-4 py-2.5 text-xs uppercase tracking-[0.12em] text-ivory focus:border-gold focus:outline-none cursor-pointer"
              >
                {PRICE_RANGE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt === 'All' ? 'Price: All' : opt}
                  </option>
                ))}
              </select>

              <select
                value={availability}
                onChange={(e) =>
                  setAvailability(e.target.value as 'All' | AvailabilityStatus)
                }
                aria-label="Filter by availability"
                className="w-full rounded-full border border-gold/25 bg-charcoal/80 px-4 py-2.5 text-xs uppercase tracking-[0.12em] text-ivory focus:border-gold focus:outline-none cursor-pointer"
              >
                {AVAILABILITY_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt === 'All' ? 'Status: All' : opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Flute Type & Bamboo Type Pill Filters */}
          <div className="mt-5 flex flex-col gap-4 border-t border-gold/15 pt-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-[10px] font-medium uppercase tracking-[0.2em] text-gold">
                Flute Type:
              </span>
              {FLUTE_TYPE_OPTIONS.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setFluteType(option)}
                  className={`rounded-full border px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                    fluteType === option
                      ? 'border-gold bg-gold text-charcoal'
                      : 'border-gold/20 bg-charcoal/60 text-ivory-muted hover:border-gold/50 hover:text-ivory'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-[10px] font-medium uppercase tracking-[0.2em] text-gold">
                Bamboo:
              </span>
              {BAMBOO_TYPE_OPTIONS.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setBambooType(option)}
                  className={`rounded-full border px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                    bambooType === option
                      ? 'border-bamboo bg-bamboo text-charcoal'
                      : 'border-gold/20 bg-charcoal/60 text-ivory-muted hover:border-gold/50 hover:text-ivory'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mt-8 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-ivory-muted/75">
          <span>
            Showing {filteredAndSorted.length} of {FLUTE_COLLECTION.length}{' '}
            Flutes
          </span>
          {selectedShopCategory && (
            <span className="text-gold">
              Category: {selectedShopCategory}
            </span>
          )}
        </div>

        {/* Product Grid */}
        <AnimatePresence mode="popLayout">
          {filteredAndSorted.length === 0 ? (
            <motion.div
              key="empty-products"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-10 rounded-2xl border border-gold/20 bg-charcoal-light/60 py-16 text-center"
            >
              <p className="font-serif text-2xl text-ivory">
                No flutes match your current filters
              </p>
              <p className="mt-2 text-sm text-ivory-muted/75">
                Reset your filters to explore the full Vinayak Flutes
                catalogue.
              </p>
              <Button
                variant="primary"
                size="md"
                onClick={clearFilters}
                className="mt-6"
              >
                Clear Filters
              </Button>
            </motion.div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredAndSorted.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={index}
                  isWishlisted={isWishlisted(product.id)}
                  onToggleWishlist={toggleWishlist}
                  onAddToCart={addToCart}
                  onViewDetails={openProductDetail}
                />
              ))}
            </div>
          )}
        </AnimatePresence>
      </Container>
    </section>
  );
}
