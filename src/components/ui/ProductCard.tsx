import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Check, Eye, Heart, ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import type { MouseEvent } from 'react';
import type { FluteProduct } from '../../types/flute';
import { Button } from './Button';

interface ProductCardProps {
  product: FluteProduct;
  index?: number;
  isWishlisted: boolean;
  onToggleWishlist: (id: string) => void;
  onAddToCart: (product: FluteProduct) => void;
  onViewDetails: (product: FluteProduct) => void;
}

/**
 * Luxury product card with subtle 3D pointer tilt, image zoom on hover,
 * availability indicator, wishlist toggle, and cart feedback.
 */
export function ProductCard({
  product,
  index = 0,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onViewDetails,
}: ProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 24 });
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4, -4]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4, 4]);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleAdd = () => {
    onAddToCart(product);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        duration: 0.65,
        delay: Math.min(index * 0.06, 0.3),
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ perspective: 1000 }}
      className="h-full"
    >
      <motion.article
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gold/20 bg-charcoal-light/90 shadow-[0_20px_50px_-18px_rgba(0,0,0,0.65)] transition-colors duration-300 hover:border-gold/55"
      >
        {/* Image Stage */}
        <div className="relative aspect-[16/11] overflow-hidden bg-charcoal">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-charcoal/20" />

          {/* Availability Badge */}
          <span
            className={`absolute left-4 top-4 rounded-full border px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] backdrop-blur-md ${
              product.availability === 'In Stock'
                ? 'border-gold/40 bg-forest/80 text-bamboo'
                : 'border-bamboo/40 bg-charcoal/80 text-ivory-muted'
            }`}
          >
            {product.availability}
          </span>

          {/* Wishlist Heart Button */}
          <motion.button
            whileTap={{ scale: 0.88 }}
            type="button"
            aria-label={
              isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'
            }
            onClick={() => onToggleWishlist(product.id)}
            className={`absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-md transition-colors cursor-pointer ${
              isWishlisted
                ? 'border-gold bg-gold text-charcoal'
                : 'border-gold/30 bg-charcoal/70 text-ivory hover:border-gold hover:text-gold'
            }`}
          >
            <Heart
              className="h-4 w-4"
              strokeWidth={1.7}
              fill={isWishlisted ? 'currentColor' : 'none'}
            />
          </motion.button>
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col justify-between p-6">
          <div>
            {/* Category, Bamboo Type & Scale */}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] font-medium uppercase tracking-[0.18em] text-gold">
              <span>{product.fluteType} Flute</span>
              <span className="text-gold/45">·</span>
              <span>{product.bambooType}</span>
              {product.scale && (
                <>
                  <span className="text-gold/45">·</span>
                  <span className="text-bamboo">{product.scale}</span>
                </>
              )}
            </div>

            <h3 className="mt-2.5 font-serif text-2xl font-medium text-ivory transition-colors group-hover:text-bamboo">
              {product.name}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-ivory-muted/80">
              {product.shortDescription}
            </p>
          </div>

          <div className="mt-6 border-t border-gold/15 pt-5">
            <div className="flex items-baseline justify-between">
              <span className="text-[11px] uppercase tracking-[0.18em] text-ivory-muted/65">
                Sample Price
              </span>
              <span className="font-serif text-2xl font-semibold text-ivory">
                ₹{product.priceInr.toLocaleString('en-IN')}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <Button
                size="sm"
                variant="outline"
                onClick={() => onViewDetails(product)}
                className="w-full"
              >
                <Eye className="h-3.5 w-3.5" />
                View Details
              </Button>
              <Button
                size="sm"
                variant="primary"
                onClick={handleAdd}
                className="w-full"
              >
                {justAdded ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Added
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-3.5 w-3.5" />
                    Add to Cart
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}
