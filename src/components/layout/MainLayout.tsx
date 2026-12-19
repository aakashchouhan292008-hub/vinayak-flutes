import { MotionConfig } from 'framer-motion';
import type { ReactNode } from 'react';
import { StoreProvider } from '../../context/StoreContext';
import { ProductDetailModal } from '../sections/ProductDetailModal';
import { LuxuryCursor } from '../ui/LuxuryCursor';
import { Preloader } from '../ui/Preloader';
import { ScrollProgressBar } from '../ui/ScrollProgressBar';
import { WhatsAppFloatingButton } from '../ui/WhatsAppFloatingButton';
import { Footer } from './Footer';
import { Navbar } from './Navbar';
import { StoreOverlays } from './StoreOverlays';

interface MainLayoutProps {
  children: ReactNode;
}

/**
 * Root responsive page shell providing global Framer Motion accessibility
 * preferences, preloader, scroll progress, desktop cursor, store UI state,
 * fixed navigation, drawers, main content, and footer.
 */
export function MainLayout({ children }: MainLayoutProps) {
  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <Preloader />
        <ScrollProgressBar />
        <LuxuryCursor />
        <div className="flex min-h-screen flex-col bg-charcoal text-ivory">
          <Navbar />
          <StoreOverlays />
          <ProductDetailModal />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppFloatingButton />
        </div>
      </StoreProvider>
    </MotionConfig>
  );
}
