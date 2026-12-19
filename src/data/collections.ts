export type CollectionGroupId = 'by-type' | 'by-bamboo' | 'special';

export interface FluteCategoryCardData {
  id: string;
  filterKey: string;
  group: CollectionGroupId;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  featured?: boolean;
}

export const FLUTE_TYPE_CATEGORIES: FluteCategoryCardData[] = [
  {
    id: 'natural-flutes',
    filterKey: 'Natural Flutes',
    group: 'by-type',
    eyebrow: 'Flutes by Type',
    title: 'Natural Flutes',
    description:
      'Pure, unblemished tonal balance crafted for classical raga meditation and expressive solo phrasing.',
    image: '/images/collections/natural-flutes.jpg',
  },
  {
    id: 'middle-flutes',
    filterKey: 'Middle Flutes',
    group: 'by-type',
    eyebrow: 'Flutes by Type',
    title: 'Middle Flutes',
    description:
      'Versatile mid-register Bansuris offering comfortable finger reach and resonant concert projection.',
    image: '/images/collections/middle-flutes.jpg',
  },
  {
    id: 'sharp-flutes',
    filterKey: 'Sharp Flutes',
    group: 'by-type',
    eyebrow: 'Flutes by Type',
    title: 'Sharp Flutes',
    description:
      'Crisp, luminous upper-register voices tailored for agile taans and vibrant ensemble accompaniment.',
    image: '/images/collections/sharp-flutes.jpg',
  },
  {
    id: 'other-flutes',
    filterKey: 'Other Flutes',
    group: 'by-type',
    eyebrow: 'Flutes by Type',
    title: 'Other Flutes',
    description:
      'Specialty deep bass and bespoke octave instruments crafted for collectors and experimental acoustics.',
    image: '/images/collections/other-flutes.jpg',
  },
];

export const BAMBOO_TYPE_CATEGORIES: FluteCategoryCardData[] = [
  {
    id: 'fry-bamboo',
    filterKey: 'Fry Bamboo',
    group: 'by-bamboo',
    eyebrow: 'Flutes by Bamboo',
    title: 'Fry Bamboo',
    description:
      'Flame-cured culms prized for their caramelized amber patina, dense wall resonance, and warm sustain.',
    image: '/images/collections/fry-bamboo.jpg',
  },
  {
    id: 'natural-bamboo',
    filterKey: 'Natural Bamboo',
    group: 'by-bamboo',
    eyebrow: 'Flutes by Bamboo',
    title: 'Natural Bamboo',
    description:
      'Unbleached, sun-seasoned bamboo preserving the raw organic voice and delicate sweetness of the reed.',
    image: '/images/collections/natural-bamboo.jpg',
  },
];

export const SPECIAL_COLLECTION_CATEGORY: FluteCategoryCardData = {
  id: 'assam-bamboo-flutes',
  filterKey: 'Assam Bamboo',
  group: 'special',
  eyebrow: 'Special Collection',
  title: 'Assam Bamboo Flutes',
  description:
    'Hand-selected reserve culms from the groves of Silchar, Assam — celebrated by concert maestros for their velvety depth and enduring stability.',
  image: '/images/collections/assam-bamboo.jpg',
  featured: true,
};
