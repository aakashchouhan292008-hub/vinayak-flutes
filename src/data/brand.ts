import type { CraftPillar, NavItem, ShopDropdownItem } from '../types/flute';

export const BRAND = {
  name: 'VINAYAK FLUTES',
  tagline: 'Handcrafted Concert-Grade Indian Bansuri',
  subTagline: 'Seasoned Assam Bamboo · Precision Acoustic Tuning · Heirloom Craft',
  atelierLocation: 'Vrindavan & Mumbai, India',
  email: 'atelier@vinayakflutes.com',
  phone: '+91 98200 00000',
  copyrightYear: new Date().getFullYear(),
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Shop', href: '#collection', hasDropdown: true },
  { label: 'Collections', href: '#collection' },
  { label: 'Our Story', href: '#craftsmanship' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export const SHOP_DROPDOWN_ITEMS: ShopDropdownItem[] = [
  {
    label: 'Natural Flutes',
    subtitle: 'Pure 440 Hz Concert Scales',
    href: '#products',
  },
  {
    label: 'Middle Flutes',
    subtitle: 'Balanced Soloist Range',
    href: '#products',
  },
  {
    label: 'Sharp Flutes',
    subtitle: 'Bright Classical Projection',
    href: '#products',
  },
  {
    label: 'Fry Bamboo',
    subtitle: 'Flame-Cured Golden Finish',
    href: '#products',
  },
  {
    label: 'Natural Bamboo',
    subtitle: 'Unbleached Raw Culm Tone',
    href: '#products',
  },
  {
    label: 'Assam Bamboo',
    subtitle: '3-Year Silchar Reserve',
    href: '#products',
  },
];

export const FOOTER_COLUMNS = [
  {
    title: 'Instruments',
    links: [
      { label: 'Concert Bass Bansuri', href: '#collection' },
      { label: 'Hindustani Classical', href: '#collection' },
      { label: 'Custom Tuned Sets', href: '#collection' },
      { label: 'Protective Hard Cases', href: '#collection' },
    ],
  },
  {
    title: 'The Atelier',
    links: [
      { label: 'Assam Bamboo Sourcing', href: '#craftsmanship' },
      { label: '440 Hz & 432 Hz Calibration', href: '#tuning' },
      { label: 'Care & Conditioning', href: '#craftsmanship' },
      { label: 'Artist Endorsements', href: '#craftsmanship' },
    ],
  },
  {
    title: 'Client Concierge',
    links: [
      { label: 'Scale Selection Advice', href: '#tuning' },
      { label: 'Worldwide Insured Shipping', href: '#footer' },
      { label: 'Warranty & Re-threading', href: '#footer' },
      { label: 'Private Studio Visits', href: '#footer' },
    ],
  },
] as const;

export const CRAFT_PILLARS: CraftPillar[] = [
  {
    id: 'bamboo',
    eyebrow: '01 · Material',
    title: 'Three-Year Seasoned Assam Bamboo',
    description:
      'Selected from mature Silchar groves, each culm is naturally cured for optimal wall density, straightness, and warm harmonic sustain.',
  },
  {
    id: 'tuning',
    eyebrow: '02 · Acoustics',
    title: 'Concert-Pitch Micro-Calibration',
    description:
      'Every tone hole is hand-beveled and tuned across two-and-a-half octaves at 440 Hz for effortless meend, gamak, and pure resonance.',
  },
  {
    id: 'binding',
    eyebrow: '03 · Finish',
    title: 'Silk Thread & Natural Beeswax',
    description:
      'Finished with fine silk bindings in antique gold and forest tones, then sealed with cold-pressed oils for lifelong tonal stability.',
  },
];
