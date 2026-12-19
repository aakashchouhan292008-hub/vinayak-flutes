export type GalleryCategory =
  | 'Bamboo Flute Collection'
  | 'Natural Bamboo Details'
  | 'Fry Bamboo'
  | 'Assam Bamboo'
  | 'Flute Craftsmanship'
  | 'Musicians Playing Bansuri';

export interface GalleryItem {
  id: string;
  category: GalleryCategory;
  title: string;
  caption: string;
  image: string;
  aspectClass: string;
}

export const GALLERY_CATEGORIES: Array<'All' | GalleryCategory> = [
  'All',
  'Bamboo Flute Collection',
  'Natural Bamboo Details',
  'Fry Bamboo',
  'Assam Bamboo',
  'Flute Craftsmanship',
  'Musicians Playing Bansuri',
];

/**
 * Editorial masonry gallery items.
 * Replace any image path with studio or live performance photography as needed.
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-assam-flagship',
    category: 'Assam Bamboo',
    title: 'Silchar Assam Reserve',
    caption:
      'Three graduated Assam bamboo Bansuris resting on deep forest velvet under warm studio lighting.',
    image: '/images/collections/assam-bamboo.jpg',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'gal-craft-inspection',
    category: 'Flute Craftsmanship',
    title: 'Selecting the Culm',
    caption:
      'Artisan hands inspecting cured golden bamboo culms for straightness and natural wall balance.',
    image: '/images/craft/bamboo-selection.jpg',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'gal-fry-macro',
    category: 'Fry Bamboo',
    title: 'Flame-Cured Amber Grain',
    caption:
      'Close-up of caramelized Fry Bamboo showing rich toasted fibers and antique-gold silk wraps.',
    image: '/images/collections/fry-bamboo.jpg',
    aspectClass: 'aspect-square',
  },
  {
    id: 'gal-natural-details',
    category: 'Natural Bamboo Details',
    title: 'Raw Cured Bamboo & Beeswax',
    caption:
      'Unbleached natural bamboo Bansuris alongside cured culms and raw golden beeswax.',
    image: '/images/collections/natural-bamboo.jpg',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'gal-collection-middle',
    category: 'Bamboo Flute Collection',
    title: 'Concert Middle Scales',
    caption:
      'Matched pair of Middle Scale Bansuris aligned on dark charcoal slate.',
    image: '/images/collections/middle-flutes.jpg',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'gal-musician-stage',
    category: 'Musicians Playing Bansuri',
    title: 'The Concert Voice',
    caption:
      'Performance-ready Bansuri crafted for meditative raga phrasing and classical stage acoustics. (Replaceable with artist performance photo)',
    image: '/images/collections/natural-flutes.jpg',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'gal-sharp-trio',
    category: 'Bamboo Flute Collection',
    title: 'Sharp Scale Ensemble',
    caption:
      'Slender Sharp Scale Bansuris arranged on warm ivory linen and teak wood.',
    image: '/images/collections/sharp-flutes.jpg',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-craft-embouchure',
    category: 'Flute Craftsmanship',
    title: 'Embouchure & Silk Binding',
    caption:
      'Precision-beveled blowing hole and fine gold silk thread wraps under warm rim light.',
    image: '/images/hero-bansuri.jpg',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'gal-specialty-pair',
    category: 'Assam Bamboo',
    title: 'Bass & Compact Editions',
    caption:
      'Deep bass Bansuri paired with a compact high-octave instrument on aged leather.',
    image: '/images/collections/other-flutes.jpg',
    aspectClass: 'aspect-[4/5]',
  },
];
