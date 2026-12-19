export type FluteCategory = 'Natural' | 'Middle' | 'Sharp' | 'Other';

export type BambooType = 'Fry Bamboo' | 'Natural Bamboo' | 'Assam Bamboo';

export type AvailabilityStatus = 'In Stock' | 'Made to Order';

export interface FluteSpecification {
  label: string;
  value: string;
}

export interface FluteProduct {
  id: string;
  slug: string;
  name: string;
  fluteType: FluteCategory;
  bambooType: BambooType;
  scale?: string;
  priceInr: number;
  availability: AvailabilityStatus;
  shortDescription: string;
  fullDescription: string;
  image: string;
  gallery: string[];
  specifications: FluteSpecification[];
  arrivalOrder: number;
}

export interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
}

export interface ShopDropdownItem {
  label: string;
  subtitle: string;
  href: string;
}

export interface CraftPillar {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
}
