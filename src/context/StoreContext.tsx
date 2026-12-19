import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { FLUTE_COLLECTION } from '../data/flutes';
import type { FluteProduct } from '../types/flute';

export type ActiveOverlay = 'none' | 'cart' | 'wishlist' | 'search';

export interface CartItem {
  product: FluteProduct;
  quantity: number;
}

const CART_STORAGE_KEY = 'vinayak_flutes_cart_v1';
const WISHLIST_STORAGE_KEY = 'vinayak_flutes_wishlist_v1';

function loadStoredCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Array<{ id: string; quantity: number }>;
    return parsed
      .map((entry) => {
        const product = FLUTE_COLLECTION.find((f) => f.id === entry.id);
        return product && entry.quantity > 0
          ? { product, quantity: entry.quantity }
          : null;
      })
      .filter((item): item is CartItem => item !== null);
  } catch {
    return [];
  }
}

function loadStoredWishlist(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [FLUTE_COLLECTION[0].id];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    const validIds = new Set(FLUTE_COLLECTION.map((f) => f.id));
    return parsed.filter(
      (id): id is string => typeof id === 'string' && validIds.has(id),
    );
  } catch {
    return [];
  }
}

interface StoreContextValue {
  cartItems: CartItem[];
  wishlistIds: string[];
  wishlistProducts: FluteProduct[];
  activeOverlay: ActiveOverlay;
  selectedShopCategory: string | null;
  selectedProduct: FluteProduct | null;
  cartCount: number;
  cartSubtotalInr: number;
  openOverlay: (overlay: ActiveOverlay) => void;
  closeOverlay: () => void;
  addToCart: (product: FluteProduct, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, delta: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  setSelectedShopCategory: (category: string | null) => void;
  openProductDetail: (product: FluteProduct) => void;
  closeProductDetail: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>(loadStoredCart);
  const [wishlistIds, setWishlistIds] = useState<string[]>(loadStoredWishlist);
  const [activeOverlay, setActiveOverlay] = useState<ActiveOverlay>('none');
  const [selectedShopCategory, setSelectedShopCategory] = useState<
    string | null
  >(null);
  const [selectedProduct, setSelectedProduct] = useState<FluteProduct | null>(
    null,
  );

  useEffect(() => {
    try {
      const compact = cartItems.map((item) => ({
        id: item.product.id,
        quantity: item.quantity,
      }));
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        WISHLIST_STORAGE_KEY,
        JSON.stringify(wishlistIds),
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlistIds]);

  const openOverlay = (overlay: ActiveOverlay) => setActiveOverlay(overlay);
  const closeOverlay = () => setActiveOverlay('none');

  const addToCart = (product: FluteProduct, quantity = 1) => {
    const safeQty = Math.max(1, Math.floor(quantity));
    if (!Number.isFinite(product.priceInr) || product.priceInr < 0) return;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + safeQty }
            : item,
        );
      }
      return [...prev, { product, quantity: safeQty }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCartItems((prev) =>
      prev.filter((item) => item.product.id !== productId),
    );
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const toggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId],
    );
  };

  const isWishlisted = (productId: string) => wishlistIds.includes(productId);

  const openProductDetail = (product: FluteProduct) => {
    setActiveOverlay('none');
    setSelectedProduct(product);
  };

  const closeProductDetail = () => setSelectedProduct(null);

  const wishlistProducts = useMemo(
    () => FLUTE_COLLECTION.filter((flute) => wishlistIds.includes(flute.id)),
    [wishlistIds],
  );

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems],
  );

  const cartSubtotalInr = useMemo(
    () =>
      cartItems.reduce((sum, item) => {
        const unit =
          Number.isFinite(item.product.priceInr) && item.product.priceInr >= 0
            ? item.product.priceInr
            : 0;
        const qty = Math.max(0, Math.floor(item.quantity));
        return sum + unit * qty;
      }, 0),
    [cartItems],
  );

  return (
    <StoreContext.Provider
      value={{
        cartItems,
        wishlistIds,
        wishlistProducts,
        activeOverlay,
        selectedShopCategory,
        selectedProduct,
        cartCount,
        cartSubtotalInr,
        openOverlay,
        closeOverlay,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isWishlisted,
        setSelectedShopCategory,
        openProductDetail,
        closeProductDetail,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return ctx;
}
