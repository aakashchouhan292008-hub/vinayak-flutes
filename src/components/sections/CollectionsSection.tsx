import { ArrowRight, Sparkles } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import {
  BAMBOO_TYPE_CATEGORIES,
  FLUTE_TYPE_CATEGORIES,
  SPECIAL_COLLECTION_CATEGORY,
} from '../../data/collections';
import { Button } from '../ui/Button';
import { CategoryCard } from '../ui/CategoryCard';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';

/**
 * Interactive Flute Collections Section:
 * 1. Flutes by Type (Natural, Middle, Sharp, Other)
 * 2. Flutes by Bamboo Type (Fry Bamboo, Natural Bamboo)
 * 3. Special Collection (Assam Bamboo Flutes)
 * Selecting any category updates StoreContext and scrolls smoothly to #products.
 */
export function CollectionsSection() {
  const { setSelectedShopCategory } = useStore();

  const handleSelectCategory = (filterKey: string) => {
    setSelectedShopCategory(filterKey);
    const el = document.getElementById('products');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleViewAll = () => {
    setSelectedShopCategory(null);
    const el = document.getElementById('products');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="collection" className="relative overflow-hidden">
      {/* Band 1: Deep Forest Green & Charcoal — Header + Flutes by Type */}
      <div className="relative border-t border-gold/15 bg-gradient-to-b from-charcoal via-forest/45 to-charcoal py-20 sm:py-28">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, rgba(216,188,142,0.55) 0px, rgba(216,188,142,0.55) 1px, transparent 1px, transparent 72px)',
          }}
        />

        <Container className="relative z-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Curated Categories"
              title="EXPLORE OUR COLLECTION"
              subtitle="Find the flute that matches your musical journey."
            />
            <Button variant="primary" size="md" onClick={handleViewAll}>
              View All Flutes
              <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
            </Button>
          </div>

          {/* 1. FLUTES BY TYPE */}
          <div className="mt-14">
            <div className="mb-6 flex items-center justify-between border-b border-gold/15 pb-3">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-gold">
                01 · Flutes by Type
              </p>
              <span className="text-xs text-ivory-muted/65">
                4 Concert Profiles
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {FLUTE_TYPE_CATEGORIES.map((cat, idx) => (
                <CategoryCard
                  key={cat.id}
                  category={cat}
                  index={idx}
                  variant="dark"
                  onSelect={handleSelectCategory}
                />
              ))}
            </div>
          </div>
        </Container>
      </div>

      {/* Band 2: Warm Ivory Contrast — Flutes by Bamboo Type + Special Collection */}
      <div className="border-t border-forest/15 bg-ivory py-20 text-charcoal sm:py-28">
        <Container>
          {/* 2. FLUTES BY BAMBOO TYPE */}
          <div>
            <div className="mb-6 flex items-center justify-between border-b border-forest/15 pb-3">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-forest">
                02 · Flutes by Bamboo Type
              </p>
              <span className="text-xs text-charcoal/65">
                Curing &amp; Acoustic Finish
              </span>
            </div>

            <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
              {BAMBOO_TYPE_CATEGORIES.map((cat, idx) => (
                <CategoryCard
                  key={cat.id}
                  category={cat}
                  index={idx}
                  variant="ivory"
                  onSelect={handleSelectCategory}
                />
              ))}
            </div>
          </div>

          {/* 3. SPECIAL COLLECTION — Assam Bamboo Flutes */}
          <div className="mt-16">
            <div className="mb-6 flex items-center gap-2.5 border-b border-forest/15 pb-3">
              <Sparkles className="h-3.5 w-3.5 text-gold-dark" />
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-forest">
                03 · Special Collection
              </p>
            </div>

            <CategoryCard
              category={SPECIAL_COLLECTION_CATEGORY}
              variant="featured"
              onSelect={handleSelectCategory}
            />
          </div>
        </Container>
      </div>
    </section>
  );
}
