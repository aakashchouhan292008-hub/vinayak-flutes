import { Atelier3DViewerSection } from '../components/sections/Atelier3DViewerSection';
import { CinematicGallerySection } from '../components/sections/CinematicGallerySection';
import { CollectionsSection } from '../components/sections/CollectionsSection';
import { ContactSection } from '../components/sections/ContactSection';
import { FaqSection } from '../components/sections/FaqSection';
import { HeroSection } from '../components/sections/HeroSection';
import { OurStorySection } from '../components/sections/OurStorySection';
import { ProductShowcaseSection } from '../components/sections/ProductShowcaseSection';
import { TestimonialsSection } from '../components/sections/TestimonialsSection';

/**
 * VINAYAK FLUTES Landing Experience:
 * Hero -> 3D Viewer -> Our Story -> Collections -> Product Showcase -> Gallery -> Testimonials -> FAQ -> Contact.
 */
export function FoundationHome() {
  return (
    <>
      <HeroSection />

      {/* Interactive 3D Bamboo Flute Viewer */}
      <Atelier3DViewerSection />

      {/* Our Story & Craftsmanship */}
      <OurStorySection />

      {/* Flute Collections */}
      <CollectionsSection />

      {/* Product Showcase & Filtering */}
      <ProductShowcaseSection />

      {/* Cinematic Photo Gallery */}
      <CinematicGallerySection />

      {/* Customer Testimonials */}
      <TestimonialsSection />

      {/* Frequently Asked Questions */}
      <FaqSection />

      {/* Contact Section */}
      <ContactSection />
    </>
  );
}
