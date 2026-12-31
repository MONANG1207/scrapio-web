export type RateCategory =
  | 'Paper'
  | 'Metals'
  | 'Appliances'
  | 'E-Waste'
  | 'Plastic';

export type RateItem = {
  id: string;
  name: string;
  category: RateCategory;
  price: number;
  unit: 'kg' | 'piece';
  image: string;
  note: string;
};

export const RATE_CATEGORIES: readonly ('All' | RateCategory)[] = [
  'All',
  'Paper',
  'Metals',
  'Appliances',
  'E-Waste',
  'Plastic',
];

export const SAMPLE_RATES: RateItem[] = [
  {
    id: 'newspaper',
    name: 'Newspaper',
    category: 'Paper',
    price: 14,
    unit: 'kg',
    image: '/assets/newspaper.jpg',
    note: 'Clean, dry bundles',
  },
  {
    id: 'cardboard',
    name: 'Cardboard Cartons',
    category: 'Paper',
    price: 10,
    unit: 'kg',
    image: '/assets/newspaper.jpg',
    note: 'Flattened corrugated boxes',
  },
  {
    id: 'iron-beam',
    name: 'Iron & Mild Steel',
    category: 'Metals',
    price: 29,
    unit: 'kg',
    image: '/assets/iron_beam.jpg',
    note: 'Rods, beams & heavy sheets',
  },
  {
    id: 'copper-brass',
    name: 'Copper & Brass',
    category: 'Metals',
    price: 420,
    unit: 'kg',
    image: '/assets/iron_beam.jpg',
    note: 'Clean wires, pipes & fittings',
  },
  {
    id: 'split-ac',
    name: 'Split AC (1.5 Ton)',
    category: 'Appliances',
    price: 3800,
    unit: 'piece',
    image: '/assets/split_ac.jpg',
    note: 'Indoor + outdoor unit',
  },
  {
    id: 'fridge',
    name: 'Refrigerator',
    category: 'Appliances',
    price: 1200,
    unit: 'piece',
    image: '/assets/split_ac.jpg',
    note: 'Single or double door',
  },
  {
    id: 'laptop',
    name: 'Laptop / Notebook',
    category: 'E-Waste',
    price: 350,
    unit: 'piece',
    image: '/assets/laptop.jpg',
    note: 'Working or non-working',
  },
  {
    id: 'plastic-bottles',
    name: 'Mixed Hard Plastic',
    category: 'Plastic',
    price: 12,
    unit: 'kg',
    image: '/assets/house.jpg',
    note: 'Clean bottles & containers',
  },
];
