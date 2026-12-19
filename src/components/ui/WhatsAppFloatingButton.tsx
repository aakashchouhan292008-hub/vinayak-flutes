import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { BRAND } from '../../data/brand';
import { buildWhatsAppEnquiryUrl } from '../../data/config';

/**
 * Fixed bottom-right floating WhatsApp contact button with subtle pulse
 * animation and hover tooltip.
 */
export function WhatsAppFloatingButton() {
  const url = buildWhatsAppEnquiryUrl(
    `Hello ${BRAND.name}, I would like to enquire about your bamboo flutes.`,
  );

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
      <motion.a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Vinayak Flutes on WhatsApp"
        whileHover={{ scale: 1.06, y: -2 }}
        whileTap={{ scale: 0.96 }}
        className="group relative flex h-14 w-14 items-center justify-center rounded-full border border-gold/55 bg-gradient-to-br from-forest to-charcoal text-gold shadow-[0_14px_35px_-8px_rgba(0,0,0,0.75)] transition-colors hover:border-gold hover:text-ivory"
      >
        {/* Subtle Pulse Ring */}
        <span className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-gold/20 [animation-duration:3s]" />

        {/* Tooltip */}
        <span className="pointer-events-none absolute right-16 hidden whitespace-nowrap rounded-full border border-gold/30 bg-charcoal/95 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-ivory opacity-0 shadow-xl backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100 sm:block">
          Chat on WhatsApp
        </span>

        <MessageCircle className="relative h-6 w-6" strokeWidth={1.7} />
      </motion.a>
    </div>
  );
}
