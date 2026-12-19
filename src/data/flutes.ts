import type { FluteProduct } from '../types/flute';

/**
 * Central editable product catalogue for VINAYAK FLUTES.
 * Sample catalogue entries: prices, availability, and specifications
 * are structured for effortless updates.
 */
export const FLUTE_COLLECTION: FluteProduct[] = [
  {
    id: 'vf-c-natural-middle',
    slug: 'c-natural-middle-flute',
    name: 'C Natural Middle Flute',
    fluteType: 'Middle',
    bambooType: 'Assam Bamboo',
    scale: 'C Natural',
    priceInr: 4500,
    availability: 'In Stock',
    shortDescription:
      'Balanced mid-register Bansuri with comfortable finger spacing and warm tonal clarity.',
    fullDescription:
      'Sample catalogue entry. Crafted from seasoned Assam bamboo, the C Natural Middle Flute offers an inviting embouchure response suited for daily riyaaz, studio recording, and classical solo phrasing.',
    image: '/images/collections/middle-flutes.jpg',
    gallery: [
      '/images/collections/middle-flutes.jpg',
      '/images/collections/assam-bamboo.jpg',
      '/images/hero-bansuri.jpg',
    ],
    specifications: [
      { label: 'Flute Type', value: 'Middle' },
      { label: 'Bamboo Type', value: 'Assam Bamboo' },
      { label: 'Musical Scale', value: 'C Natural' },
      { label: 'Binding', value: 'Silk Thread Wrap' },
    ],
    arrivalOrder: 6,
  },
  {
    id: 'vf-natural-bamboo-flute',
    slug: 'natural-bamboo-flute',
    name: 'Natural Bamboo Flute',
    fluteType: 'Natural',
    bambooType: 'Natural Bamboo',
    scale: 'G Natural',
    priceInr: 5800,
    availability: 'In Stock',
    shortDescription:
      'Unbleached sun-cured bamboo preserving the organic, sweet resonance of the natural reed.',
    fullDescription:
      'Sample catalogue entry. Finished in its natural pale-gold bamboo tone without artificial bleaching, delivering an airy, meditative timbre favored by traditionalists.',
    image: '/images/collections/natural-bamboo.jpg',
    gallery: [
      '/images/collections/natural-bamboo.jpg',
      '/images/collections/natural-flutes.jpg',
      '/images/hero-bansuri.jpg',
    ],
    specifications: [
      { label: 'Flute Type', value: 'Natural' },
      { label: 'Bamboo Type', value: 'Natural Bamboo' },
      { label: 'Musical Scale', value: 'G Natural' },
      { label: 'Finish', value: 'Natural Beeswax & Oil' },
    ],
    arrivalOrder: 5,
  },
  {
    id: 'vf-fry-bamboo-flute',
    slug: 'fry-bamboo-flute',
    name: 'Fry Bamboo Flute',
    fluteType: 'Natural',
    bambooType: 'Fry Bamboo',
    scale: 'E Natural',
    priceInr: 7200,
    availability: 'In Stock',
    shortDescription:
      'Flame-cured caramelized bamboo with dense wall resonance and rich harmonic sustain.',
    fullDescription:
      'Sample catalogue entry. Gently flame-treated to achieve a deep amber patina and enhanced structural density, offering focused projection and enduring tonal warmth.',
    image: '/images/collections/fry-bamboo.jpg',
    gallery: [
      '/images/collections/fry-bamboo.jpg',
      '/images/collections/natural-flutes.jpg',
      '/images/hero-bansuri.jpg',
    ],
    specifications: [
      { label: 'Flute Type', value: 'Natural' },
      { label: 'Bamboo Type', value: 'Fry Bamboo' },
      { label: 'Musical Scale', value: 'E Natural' },
      { label: 'Finish', value: 'Flame-Cured Amber' },
    ],
    arrivalOrder: 4,
  },
  {
    id: 'vf-assam-bamboo-flute',
    slug: 'assam-bamboo-flute',
    name: 'Assam Bamboo Flute',
    fluteType: 'Middle',
    bambooType: 'Assam Bamboo',
    scale: 'E Bass',
    priceInr: 11500,
    availability: 'In Stock',
    shortDescription:
      'Reserve-grade Silchar Assam culm with deep concert projection and antique-gold silk wraps.',
    fullDescription:
      'Sample catalogue entry. Selected from mature Assam bamboo groves and finished with fine silk bindings for deep, velvety lower-octave resonance on stage and in studio.',
    image: '/images/collections/assam-bamboo.jpg',
    gallery: [
      '/images/collections/assam-bamboo.jpg',
      '/images/hero-bansuri.jpg',
      '/images/collections/middle-flutes.jpg',
    ],
    specifications: [
      { label: 'Flute Type', value: 'Middle' },
      { label: 'Bamboo Type', value: 'Assam Bamboo' },
      { label: 'Musical Scale', value: 'E Bass' },
      { label: 'Origin', value: 'Assam Reserve' },
    ],
    arrivalOrder: 3,
  },
  {
    id: 'vf-sharp-flute',
    slug: 'sharp-flute',
    name: 'Sharp Flute',
    fluteType: 'Sharp',
    bambooType: 'Fry Bamboo',
    scale: 'C# Sharp',
    priceInr: 6400,
    availability: 'In Stock',
    shortDescription:
      'Crisp, luminous upper-register voice tailored for agile taans and bright accompaniment.',
    fullDescription:
      'Sample catalogue entry. Crafted for precision in sharp scales, offering quick breath response and clear articulation across rapid classical phrases.',
    image: '/images/collections/sharp-flutes.jpg',
    gallery: [
      '/images/collections/sharp-flutes.jpg',
      '/images/collections/fry-bamboo.jpg',
      '/images/hero-bansuri.jpg',
    ],
    specifications: [
      { label: 'Flute Type', value: 'Sharp' },
      { label: 'Bamboo Type', value: 'Fry Bamboo' },
      { label: 'Musical Scale', value: 'C# Sharp' },
      { label: 'Binding', value: 'Crimson & Gold Silk' },
    ],
    arrivalOrder: 2,
  },
  {
    id: 'vf-other-natural-flutes',
    slug: 'other-natural-flutes',
    name: 'Other Natural Flutes',
    fluteType: 'Other',
    bambooType: 'Natural Bamboo',
    scale: 'D Natural',
    priceInr: 13200,
    availability: 'Made to Order',
    shortDescription:
      'Specialty deep-octave and bespoke concert Bansuris crafted to individual player preferences.',
    fullDescription:
      'Sample catalogue entry. Custom-crafted specialty flutes including deep bass and extended-range Bansuris tailored for collectors and concert soloists.',
    image: '/images/collections/other-flutes.jpg',
    gallery: [
      '/images/collections/other-flutes.jpg',
      '/images/collections/natural-bamboo.jpg',
      '/images/hero-bansuri.jpg',
    ],
    specifications: [
      { label: 'Flute Type', value: 'Other' },
      { label: 'Bamboo Type', value: 'Natural Bamboo' },
      { label: 'Musical Scale', value: 'D Natural' },
      { label: 'Craft Mode', value: 'Bespoke Order' },
    ],
    arrivalOrder: 1,
  },
];
