import { BedDouble, Award, ShieldCheck } from 'lucide-react';

// Official 2026-27 LPU Residential & Mess Rates (Synced 1:1 with Hostel.jsx)
export const HOSTEL_RATES = {
  none: { name: 'Day Scholar / Off-Campus', cost: 0, tag: 'Day Scholar', bath: 'N/A', powerQuota: 'N/A' },
  'studio-1': { name: '1-Seater Studio Apartment (AC + Kitchenette)', cost: 190000, tag: 'Studio AC', bath: 'Attached Private + Geyser', powerQuota: '1,000 Units/Session' },
  'studio-2': { name: '2-Seater Studio Apartment (AC + Kitchenette)', cost: 140000, tag: 'Studio AC', bath: 'Attached Shared + Geyser', powerQuota: '1,500 Units/Session' },
  'studio-3': { name: '3-Seater Studio Apartment (AC + Kitchenette)', cost: 120000, tag: 'Studio AC', bath: 'Attached Modern + Geyser', powerQuota: '1,650 Units/Session' },
  'studio-4': { name: '4-Seater Studio Apartment (AC + Kitchenette)', cost: 100000, tag: 'Studio AC', bath: 'Attached Shared + Geyser', powerQuota: '2,000 Units/Session' },
  'ac-1': { name: '1-Seater Standard Room (AC)', cost: 153000, tag: 'Standard AC', bath: 'Attached Private', powerQuota: '1,000 Units/Session' },
  'ac-2': { name: '2-Seater Room (AC)', cost: 133000, tag: 'Standard AC', bath: 'Attached Shared', powerQuota: '1,500 Units/Session' },
  'ac-3': { name: '3-Seater Room (AC)', cost: 113000, tag: 'Standard AC', bath: 'Attached Shared', powerQuota: '1,650 Units/Session' },
  'ac-4': { name: '4-Seater Room (AC)', cost: 93000, tag: 'Standard AC', bath: 'Attached / Floor', powerQuota: '2,000 Units/Session' },
  'ac-5': { name: '5-Seater Room (AC)', cost: 81000, tag: 'Standard AC', bath: 'Shared Floor', powerQuota: '2,000 Units/Session' },
  'ac-6': { name: '6/7/8-Seater Dormitory (AC)', cost: 81000, tag: 'Standard AC', bath: 'Shared Floor', powerQuota: '2,100–2,800 Units' },
  'standard-2': { name: '2-Seater Standard (Air-Cooled)', cost: 113000, tag: 'Air-Cooled', bath: 'Attached / Shared', powerQuota: '800 Units/Session' },
  'standard-3': { name: '3-Seater Standard (Air-Cooled)', cost: 98000, tag: 'Air-Cooled', bath: 'Shared', powerQuota: '1,050 Units/Session' },
  'standard-4': { name: '4-Seater Standard (Air-Cooled)', cost: 83000, tag: 'Air-Cooled', bath: 'Shared', powerQuota: '1,200 Units/Session' },
  'standard-5': { name: '5-Seater Standard (Air-Cooled)', cost: 72000, tag: 'Air-Cooled', bath: 'Shared Floor', powerQuota: '1,500 Units/Session' },
  'standard-6': { name: '6/7/8-Seater Dormitory (Air-Cooled)', cost: 72000, tag: 'Air-Cooled', bath: 'Shared Floor', powerQuota: '1,500 Units/Session' },
  'suite-4x2': { name: '4x2-Seater Suite (Air-Cooled)', cost: 72000, tag: 'Air-Cooled', bath: 'Shared Suite', powerQuota: '1,500 Units/Session' },
};

export const MESS_RATES = {
  none: { name: 'Uni-Mall Food Court Dining Card (₹0 Mandatory)', cost: 0, desc: 'Pay-as-you-eat across 40+ campus cafes, Dominos, Subway & food courts' },
  'std-veg': { name: 'Standard Vegetarian Mess Plan (₹40,000 / Session)', cost: 40000, desc: '4 hygienic vegetarian meals daily (Breakfast, Lunch, Evening Snacks, Dinner)' },
  special: { name: 'Special / Multi-Cuisine Mess Plan (₹55,000 / Session)', cost: 55000, desc: 'North, South, Continental & Chinese live counters with weekend feasts' },
  'non-veg': { name: 'Non-Vegetarian Dining Add-On (₹60,000 / Session)', cost: 60000, desc: 'Dedicated non-vegetarian dining zone with protein-rich daily curries & grills' },
};

export const LAUNDRY_RATE = 5400; // Annual automated laundry charge
export const ANNUAL_EXAM_FEE = 9000; // ₹4,500 per semester

export const RESIDENTIAL_SERVICES = [
  {
    category: 'Hostel Accommodation (Room Charges)',
    icon: BedDouble,
    duration: 'Annual (10 Months Academic Session 2026-27)',
    bg: 'rgba(234,88,12,0.1)',
    color: '#EA580C',
    items: [
      { name: '1-Seater Studio Apartment (AC + Kitchenette)', fee: '₹1,90,000 / yr', desc: 'Independent luxury studio apartment with single hydraulic bed, split AC, personal kitchenette, refrigerator, geyser, and balcony.' },
      { name: '2-Seater Studio Apartment (AC + Kitchenette)', fee: '₹1,40,000 / yr', desc: 'Twin-sharing luxury studio apartment with modular kitchenette, attached washroom with geyser, split AC, and refrigerator.' },
      { name: '3-Seater Studio Apartment (AC + Kitchenette)', fee: '₹1,20,000 / yr', desc: 'Triple-sharing studio flat layout with split AC, modular kitchenette, and modern attached bathroom.' },
      { name: '4-Seater Studio Apartment (AC + Kitchenette)', fee: '₹1,00,000 / yr', desc: 'Quad-sharing apartment flat living with split AC, modular pantry/kitchenette, and attached bathroom.' },
      { name: '1-Seater Standard Room (AC)', fee: '₹1,53,000 / yr', desc: 'Individual room with attached washroom, study desk, ergonomic chair, wooden wardrobe, geyser, and air conditioner.' },
      { name: '2-Seater Room (AC)', fee: '₹1,33,000 / yr', desc: 'Climate-controlled dual occupancy suite with attached bathroom, water heater, and study units.' },
      { name: '3-Seater Room (AC)', fee: '₹1,13,000 / yr', desc: 'Triple sharing room with dedicated split AC and personal study stations.' },
      { name: '4-Seater Room (AC)', fee: '₹93,000 / yr', desc: 'Four occupancy climate-controlled room with high-efficiency split AC.' },
      { name: '5-Seater / 6-8 Seater Dormitory (AC)', fee: '₹81,000 / yr', desc: 'Economical AC shared living with individual study desks, lockers, and 24/7 power backup.' },
      { name: '2-Seater Room (Air-Cooled)', fee: '₹1,13,000 / yr', desc: 'Twin sharing room designed for academic focus with air-cooling ducting.' },
      { name: '3-Seater Room (Air-Cooled)', fee: '₹98,000 / yr', desc: 'Triple sharing with natural ventilation, attached balcony, and individual lockable storage.' },
      { name: '4-Seater Room (Air-Cooled)', fee: '₹83,000 / yr', desc: 'Spacious 4-sharing room with individual study desk, wardrobe, and desert cooling ducts.' },
      { name: '5-Seater / 6-8 Seater / 4x2 Suite (Air-Cooled)', fee: '₹72,000 / yr', desc: 'Most affordable residential tier with full campus Wi-Fi, 24/7 security, and study access.' },
    ],
  },
  {
    category: 'Food & Mess Dining Plans',
    icon: Award,
    duration: 'Annual / Per Academic Session (2026-27)',
    bg: 'rgba(16,185,129,0.1)',
    color: '#10B981',
    items: [
      { name: 'Standard Vegetarian Mess Plan', fee: '₹40,000 / Session', desc: '4 wholesome vegetarian meals daily (Breakfast, Lunch, Evening Snacks, Dinner) with North & South Indian menus.' },
      { name: 'Special / Multi-Cuisine Mess Plan', fee: '₹55,000 / Session', desc: 'Enhanced menu featuring live counters, Continental, Chinese, and weekend special feasts.' },
      { name: 'Non-Vegetarian Dining Add-On', fee: '₹60,000 / Session', desc: 'Dedicated non-vegetarian dining zone serving fresh chicken, egg, and protein-rich curries & grills.' },
      { name: 'Uni-Mall Food Court Dining Card', fee: '₹0 Mandatory (Pay As You Eat)', desc: 'Dine freely across 40+ campus cafes, Dominos, Subway, and Uni-Mall food courts.' },
    ],
  },
  {
    category: 'University Laundry Service',
    icon: ShieldCheck,
    duration: 'Annual Service (10 Months Session)',
    bg: 'rgba(59,130,246,0.1)',
    color: '#3B82F6',
    items: [
      { name: 'Standard Automated Laundry Facility', fee: '₹5,400 / yr', desc: 'Up to 70 garments per month. Washed, steam-ironed, and packed within 48 hours with barcode tracking.' },
      { name: 'Self-Service Laundromat', fee: '₹50 / wash cycle', desc: 'Coin/card-operated automatic washing machines and tumble dryers located in residential tower basements.' },
    ],
  },
];
