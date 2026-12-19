import type { CartItem } from '../context/StoreContext';

/**
 * Central environment-backed store configuration for VINAYAK FLUTES.
 * Set these in `.env` (or Vercel Environment Variables) using VITE_* keys.
 */
export const WHATSAPP_CONFIG = {
  businessNumber:
    import.meta.env.VITE_WHATSAPP_NUMBER?.replace(/\D/g, '') || '910000000000',
  brandHeader: 'VINAYAK FLUTES – NEW ORDER',
} as const;

export const CONTACT_CONFIG = {
  email: import.meta.env.VITE_CONTACT_EMAIL || 'contact@vinayakflutes.com',
  instagramUrl: import.meta.env.VITE_INSTAGRAM_URL || '',
  youtubeUrl: import.meta.env.VITE_YOUTUBE_URL || '',
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://vinayakflutes.com',
  location: 'India',
} as const;

export interface CustomerOrderDetails {
  fullName: string;
  phone: string;
  address: string;
  notes?: string;
}

/**
 * Formats a verified INR currency string.
 */
export function formatInr(amount: number): string {
  const safeAmount = Number.isFinite(amount) && amount >= 0 ? amount : 0;
  return `₹${safeAmount.toLocaleString('en-IN')}`;
}

/**
 * Generates a formatted WhatsApp order URL from validated cart items and customer details.
 */
export function buildWhatsAppOrderUrl(
  customer: CustomerOrderDetails,
  cartItems: CartItem[],
  subtotalInr: number,
): string {
  const lines: string[] = [
    WHATSAPP_CONFIG.brandHeader,
    '',
    `Customer Name: ${customer.fullName.trim()}`,
    `Customer Phone: ${customer.phone.trim()}`,
    `Delivery Address: ${customer.address.trim()}`,
  ];

  if (customer.notes && customer.notes.trim()) {
    lines.push(`Order Notes: ${customer.notes.trim()}`);
  }

  lines.push('', 'Selected Products:');

  for (const { product, quantity } of cartItems) {
    const unitPrice =
      Number.isFinite(product.priceInr) && product.priceInr >= 0
        ? product.priceInr
        : 0;
    const safeQty = Math.max(1, Math.floor(quantity));
    const lineTotal = unitPrice * safeQty;

    lines.push(
      `- ${product.name}`,
      `  Flute Type: ${product.fluteType}`,
      `  Bamboo Type: ${product.bambooType}`,
      `  Quantity: ${safeQty}`,
      `  Unit Price: ${formatInr(unitPrice)}`,
      `  Total Price: ${formatInr(lineTotal)}`,
    );
  }

  lines.push(
    '',
    `Order Subtotal: ${formatInr(subtotalInr)}`,
    `Grand Total: ${formatInr(subtotalInr)}`,
  );

  return `https://wa.me/${WHATSAPP_CONFIG.businessNumber}?text=${encodeURIComponent(
    lines.join('\n'),
  )}`;
}

/**
 * Generates a WhatsApp product enquiry URL using the central business number.
 */
export function buildWhatsAppEnquiryUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_CONFIG.businessNumber}?text=${encodeURIComponent(
    message,
  )}`;
}
