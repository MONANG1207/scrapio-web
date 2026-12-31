export type BulkCategory =
  | 'Ferrous'
  | 'Non-Ferrous'
  | 'E-Waste'
  | 'Plastic'
  | 'Paper'
  | 'Machinery';

export const BULK_CATEGORIES: {
  id: BulkCategory;
  summary: string;
  typicalLot: string;
  sampleRange: string;
}[] = [
  {
    id: 'Ferrous',
    summary: 'HMS 1 & 2, MS turnings, press-shop offcuts, and structural steel.',
    typicalLot: '1,000 kg – 25,000 kg',
    sampleRange: '₹28 – ₹34 / kg (sample)',
  },
  {
    id: 'Non-Ferrous',
    summary: 'Aluminium extrusions, copper coils, brass turnings, and zinc scrap.',
    typicalLot: '250 kg – 5,000 kg',
    sampleRange: '₹180 – ₹620 / kg (sample)',
  },
  {
    id: 'E-Waste',
    summary: 'Retired office laptops, servers, UPS units, and PCB assemblies.',
    typicalLot: '100 kg – 3,000 kg',
    sampleRange: '₹45 – ₹350 / kg (sample)',
  },
  {
    id: 'Plastic',
    summary: 'HDPE drums, PP runners, LDPE wrap bales, and industrial crates.',
    typicalLot: '500 kg – 10,000 kg',
    sampleRange: '₹16 – ₹42 / kg (sample)',
  },
  {
    id: 'Paper',
    summary: 'OCC corrugated bales, office shreddings, and printing trimmings.',
    typicalLot: '1,000 kg – 15,000 kg',
    sampleRange: '₹11 – ₹18 / kg (sample)',
  },
  {
    id: 'Machinery',
    summary: 'Decommissioned lathes, motors, transformers, and plant equipment.',
    typicalLot: '1 – 10 units',
    sampleRange: 'Per-lot inspection (sample)',
  },
];

export const DEMO_BIDS = [
  { rank: 1, buyer: 'Narmada Re-Rollers Pvt. Ltd.', city: 'Ahmedabad', pricePerKg: 31.5, badge: 'Top Bid' },
  { rank: 2, buyer: 'Shakti Furnace & Alloys', city: 'Vadodara', pricePerKg: 30.75, badge: 'Verified' },
  { rank: 3, buyer: 'Kaveri Metal Recyclers', city: 'Surat', pricePerKg: 29.8, badge: 'Verified' },
];
