import { Mail, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { BRAND, NAV_ITEMS, SHOP_DROPDOWN_ITEMS } from '../../data/brand';
import { buildWhatsAppEnquiryUrl, CONTACT_CONFIG } from '../../data/config';
import { Container } from '../ui/Container';
import { InstagramIcon, YoutubeIcon } from '../ui/SocialIcons';

function scrollToHref(href: string) {
  if (href === '#home' || href === '#') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  const id = href.replace('#', '');
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/**
 * Luxury multi-column footer for VINAYAK FLUTES featuring navigation links,
 * product categories, social channels, and legal link placeholders.
 */
export function Footer() {
  const { setSelectedShopCategory } = useStore();
  const [legalNotice, setLegalNotice] = useState<'privacy' | 'terms' | null>(
    null,
  );

  const whatsappUrl = buildWhatsAppEnquiryUrl(
    `Hello ${BRAND.name}, I would like to know more about your bamboo flutes.`,
  );

  const handleCategoryClick = (label: string) => {
    setSelectedShopCategory(label);
    scrollToHref('#products');
  };

  return (
    <footer
      id="footer"
      className="border-t border-gold/20 bg-charcoal pt-16 pb-10 text-ivory-muted"
    >
      <Container>
        <div className="grid gap-12 pb-14 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <p className="font-serif text-2xl font-semibold tracking-[0.18em] text-ivory">
              {BRAND.name}
            </p>
            <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
              CRAFTING MUSIC, ONE BREATH AT A TIME.
            </p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory-muted/80">
              Dedicated since 2018 to crafting bamboo flutes for musicians at
              every stage of their musical journey.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/25 bg-forest/35 text-ivory-muted transition-colors hover:border-gold hover:text-gold"
              >
                <MessageCircle className="h-4 w-4" />
              </a>

              {CONTACT_CONFIG.instagramUrl ? (
                <a
                  href={CONTACT_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/25 bg-forest/35 text-ivory-muted transition-colors hover:border-gold hover:text-gold"
                >
                  <InstagramIcon className="h-4 w-4" />
                </a>
              ) : (
                <span
                  title="Configure Instagram URL in src/data/config.ts"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/15 bg-charcoal-light text-ivory-muted/45"
                >
                  <InstagramIcon className="h-4 w-4" />
                </span>
              )}

              {CONTACT_CONFIG.youtubeUrl ? (
                <a
                  href={CONTACT_CONFIG.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/25 bg-forest/35 text-ivory-muted transition-colors hover:border-gold hover:text-gold"
                >
                  <YoutubeIcon className="h-4 w-4" />
                </a>
              ) : (
                <span
                  title="Configure YouTube URL in src/data/config.ts"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/15 bg-charcoal-light text-ivory-muted/45"
                >
                  <YoutubeIcon className="h-4 w-4" />
                </span>
              )}

              <a
                href={`mailto:${CONTACT_CONFIG.email}`}
                aria-label="Email"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/25 bg-forest/35 text-ivory-muted transition-colors hover:border-gold hover:text-gold"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navigation, Product Categories & Social */}
          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h3 className="font-serif text-lg font-medium text-ivory">
                Navigation
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                {NAV_ITEMS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToHref(item.href);
                      }}
                      className="text-ivory-muted/75 transition-colors duration-200 hover:text-gold"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-serif text-lg font-medium text-ivory">
                Product Categories
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                {SHOP_DROPDOWN_ITEMS.map((cat) => (
                  <li key={cat.label}>
                    <button
                      type="button"
                      onClick={() => handleCategoryClick(cat.label)}
                      className="text-left text-ivory-muted/75 transition-colors duration-200 hover:text-gold cursor-pointer"
                    >
                      {cat.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-serif text-lg font-medium text-ivory">
                Connect
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ivory-muted/75 transition-colors duration-200 hover:text-gold"
                  >
                    WhatsApp
                  </a>
                </li>
                <li>
                  {CONTACT_CONFIG.instagramUrl ? (
                    <a
                      href={CONTACT_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ivory-muted/75 transition-colors duration-200 hover:text-gold"
                    >
                      Instagram
                    </a>
                  ) : (
                    <span className="text-ivory-muted/45">
                      Instagram (Pending)
                    </span>
                  )}
                </li>
                <li>
                  {CONTACT_CONFIG.youtubeUrl ? (
                    <a
                      href={CONTACT_CONFIG.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ivory-muted/75 transition-colors duration-200 hover:text-gold"
                    >
                      YouTube
                    </a>
                  ) : (
                    <span className="text-ivory-muted/45">
                      YouTube (Pending)
                    </span>
                  )}
                </li>
                <li>
                  <a
                    href={`mailto:${CONTACT_CONFIG.email}`}
                    className="text-ivory-muted/75 transition-colors duration-200 hover:text-gold"
                  >
                    {CONTACT_CONFIG.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Legal Placeholder Notice */}
        {legalNotice && (
          <div className="mb-6 flex items-center justify-between rounded-xl border border-gold/25 bg-forest/40 px-4 py-3 text-xs text-ivory">
            <span>
              {legalNotice === 'privacy'
                ? 'Privacy Policy Placeholder: Replace this notice with your published Privacy Policy page.'
                : 'Terms and Conditions Placeholder: Replace this notice with your published Terms & Conditions page.'}
            </span>
            <button
              type="button"
              onClick={() => setLegalNotice(null)}
              className="ml-4 text-gold underline cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Bottom Legal Bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-gold/15 pt-8 text-xs text-ivory-muted/65 sm:flex-row sm:items-center">
          <p>
            © {BRAND.copyrightYear} {BRAND.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => setLegalNotice('privacy')}
              className="transition-colors hover:text-gold cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalNotice('terms')}
              className="transition-colors hover:text-gold cursor-pointer"
            >
              Terms and Conditions
            </button>
          </div>
        </div>
      </Container>
    </footer>
  );
}
