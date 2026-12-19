export interface CraftGalleryItem {
  id: string;
  label: string;
  caption: string;
  image: string;
  spanClass: string;
}

export interface TimelineMilestone {
  year: string;
  description: string;
}

export const OUR_STORY_CONTENT = {
  eyebrow: 'Our Story · Est. 2018',
  heading: 'THE ART BEHIND EVERY NOTE',
  subtitle: 'Where tradition, nature and craftsmanship come together.',
  paragraphs: [
    'At Vinayak Flutes, we believe a flute is more than just a musical instrument. It is a beautiful connection between nature, craftsmanship and music.',
    'Since 2018, our journey has been dedicated to creating bamboo flutes for musicians at every stage of their musical journey.',
    'From selecting bamboo to shaping each flute, we value the art, patience and attention to detail behind every instrument.',
    'Our goal is to bring the beauty of bamboo flute music closer to musicians and music lovers.',
  ],
} as const;

export const BRAND_TIMELINE: TimelineMilestone[] = [
  {
    year: '2018',
    description: 'Beginning of Vinayak Flutes.',
  },
  {
    year: 'Present',
    description:
      'Continuing our journey of creating bamboo flutes for musicians.',
  },
];

export const CRAFTSMANSHIP_GALLERY: CraftGalleryItem[] = [
  {
    id: 'bamboo-selection',
    label: 'Bamboo Selection',
    caption: 'Inspecting mature, straight bamboo culms for natural balance.',
    image: '/images/craft/bamboo-selection.jpg',
    spanClass: 'md:col-span-7 md:aspect-[16/10]',
  },
  {
    id: 'natural-textures',
    label: 'Natural Bamboo Textures',
    caption: 'Organic longitudinal grain and sun-cured golden patina.',
    image: '/images/collections/fry-bamboo.jpg',
    spanClass: 'md:col-span-5 md:aspect-[4/3]',
  },
  {
    id: 'flute-making',
    label: 'Flute-Making Process',
    caption: 'Patient hand-shaping and silk thread binding in the atelier.',
    image: '/images/collections/middle-flutes.jpg',
    spanClass: 'md:col-span-5 md:aspect-[4/3]',
  },
  {
    id: 'finger-hole-craft',
    label: 'Finger-Hole Craftsmanship',
    caption: 'Carefully beveled tone holes for clear, effortless response.',
    image: '/images/hero-bansuri.jpg',
    spanClass: 'md:col-span-7 md:aspect-[16/10]',
  },
  {
    id: 'finished-collections',
    label: 'Finished Flute Collections',
    caption: 'Graduated Bansuris ready for musicians across every scale.',
    image: '/images/collections/assam-bamboo.jpg',
    spanClass: 'md:col-span-6 md:aspect-[16/10]',
  },
  {
    id: 'closeup-details',
    label: 'Close-Up Product Details',
    caption: 'Crisp bamboo finish and fine antique-gold silk wraps.',
    image: '/images/collections/sharp-flutes.jpg',
    spanClass: 'md:col-span-6 md:aspect-[16/10]',
  },
];

export const STORY_CTA = {
  heading: 'DISCOVER THE SOUND OF NATURE',
  description: 'Explore our collection and find the flute that speaks to you.',
  buttonLabel: 'EXPLORE OUR FLUTES',
} as const;
