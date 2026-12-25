export type HeroThemeId = 'black' | 'sky' | 'sand';

export type ProductCategory =
  | 'all'
  | 'cotton'
  | 'polo'
  | 'stock'
  | 'cutting'
  | 'legends'
  | 'originals';

export interface HeroTheme {
  id: HeroThemeId;
  label: string;
  productId: string;
  image: string;
  gradientTop: string;
  gradientMid: string;
  gradientBottom: string;
  titleColor: string;
  badgeBg: string;
  badgeBorder: string;
  badgeChipBg: string;
  badgeChipText: string;
  badgeText: string;
  cubeTopApex: string;
  cubeTopBase: string;
  cubeLeftTop: string;
  cubeLeftBottom: string;
  cubeRightTop: string;
  cubeRightBottom: string;
  cubeEdge: string;
  dotColor: string;
}

export interface CapProduct {
  id: string;
  name: string;
  subtitle: string;
  priceEgp: number;
  image: string;
  category: Exclude<ProductCategory, 'all'>;
  colorName: string;
  badge?: string;
  description: string;
  fit: string;
  fabric: string;
}

export interface LifestyleTile {
  id: string;
  title: string;
  category: Exclude<ProductCategory, 'all'>;
  image: string;
  alt: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon: 'cotton' | 'style' | 'comfort' | 'unique';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BRAND_NAME = 'CAPITAL';
export const FOOTER_WORD = 'CAPS';
export const FREE_SHIPPING_THRESHOLD_EGP = 1200;
export const STANDARD_SHIPPING_EGP = 65;

export const HERO_THEMES: HeroTheme[] = [
  {
    id: 'black',
    label: 'Black',
    productId: 'cap-no-time-black',
    image: '/assets/cap-black.png',
    gradientTop: '#F4F4F5',
    gradientMid: '#D6D6DA',
    gradientBottom: '#B8B8BE',
    titleColor: '#66666A',
    badgeBg: 'rgba(235, 235, 238, 0.72)',
    badgeBorder: 'rgba(110, 110, 118, 0.34)',
    badgeChipBg: '#7E7E85',
    badgeChipText: '#FFFFFF',
    badgeText: '#49494E',
    cubeTopApex: '#C8C8CE',
    cubeTopBase: '#EFEFF2',
    cubeLeftTop: '#F3F3F6',
    cubeLeftBottom: '#C8C8CE',
    cubeRightTop: '#A4A4AC',
    cubeRightBottom: '#C6C6CC',
    cubeEdge: 'rgba(255, 255, 255, 0.85)',
    dotColor: '#2B2B2F',
  },
  {
    id: 'sky',
    label: 'Sky',
    productId: 'cap-polo-sky',
    image: '/assets/cap-sky.png',
    gradientTop: '#FBFDFE',
    gradientMid: '#DCEFFB',
    gradientBottom: '#C0E2F8',
    titleColor: '#74B7E6',
    badgeBg: 'rgba(235, 246, 254, 0.78)',
    badgeBorder: 'rgba(116, 183, 230, 0.45)',
    badgeChipBg: '#84BFE9',
    badgeChipText: '#FFFFFF',
    badgeText: '#467CA4',
    cubeTopApex: '#C4E2F6',
    cubeTopBase: '#F2F9FE',
    cubeLeftTop: '#F6FBFF',
    cubeLeftBottom: '#CAE6F8',
    cubeRightTop: '#A3D0EE',
    cubeRightBottom: '#CBE6F8',
    cubeEdge: 'rgba(255, 255, 255, 0.9)',
    dotColor: '#9CCBEF',
  },
  {
    id: 'sand',
    label: 'Sand',
    productId: 'cap-nerdy-sand',
    image: '/assets/cap-sand.png',
    gradientTop: '#FCFBF8',
    gradientMid: '#EDE1CE',
    gradientBottom: '#DECBA9',
    titleColor: '#D8C2A2',
    badgeBg: 'rgba(244, 236, 223, 0.78)',
    badgeBorder: 'rgba(196, 174, 141, 0.5)',
    badgeChipBg: '#DECBA9',
    badgeChipText: '#5F4E37',
    badgeText: '#6B583F',
    cubeTopApex: '#DFCCA9',
    cubeTopBase: '#F6EFE3',
    cubeLeftTop: '#FBF7F0',
    cubeLeftBottom: '#E6D6BC',
    cubeRightTop: '#CDB792',
    cubeRightBottom: '#E2D0B2',
    cubeEdge: 'rgba(255, 252, 246, 0.88)',
    dotColor: '#DFC7A5',
  },
];

export const PRODUCTS: CapProduct[] = [
  {
    id: 'cap-sri-lanka',
    name: 'Sri Lanka',
    subtitle: 'Cap',
    priceEgp: 310,
    image: '/assets/cap-espresso.png',
    category: 'cotton',
    colorName: 'Washed Espresso',
    badge: 'Best seller',
    description:
      'Garment-dyed brushed cotton twill with a soft unstructured crown and subtle vintage patina for effortless daily rotation.',
    fit: 'Unstructured 6-panel, adjustable antique brass buckle (54–61 cm)',
    fabric: '100% Combed Egyptian Cotton Twill, 290 GSM',
  },
  {
    id: 'cap-ymr-track',
    name: 'YMR Track Club',
    subtitle: 'Cap',
    priceEgp: 290,
    image: '/assets/cap-cream.png',
    category: 'stock',
    colorName: 'Vintage Cream',
    badge: 'Best seller',
    description:
      'Lightweight athletic silhouette finished in warm stone cream with crisp tonal panel stitching and breathable eyelets.',
    fit: 'Mid-profile curved visor, quick-adjust woven strap',
    fabric: '100% Washed Organic Cotton, soft moisture sweatband',
  },
  {
    id: 'cap-limited-1938',
    name: 'Limited Edition 1938',
    subtitle: 'Cap',
    priceEgp: 340,
    image: '/assets/cap-charcoal.png',
    category: 'originals',
    colorName: 'Charcoal Washed',
    badge: 'Limited run',
    description:
      'Heavy-wash charcoal canvas with raised white archival embroidery and distressed brim detailing curated from verified retail stock.',
    fit: 'Relaxed low-crown dad fit, brushed steel slider',
    fabric: '100% Heavyweight Stone-Washed Cotton',
  },
  {
    id: 'cap-legends-navy',
    name: 'Legends Two-Tone',
    subtitle: 'Cap',
    priceEgp: 330,
    image: '/assets/cap-legends.png',
    category: 'legends',
    colorName: 'Deep Navy / Sand Brim',
    badge: 'New collection',
    description:
      'Signature deep navy crown paired with a warm cream contrast visor from The Legends collection—balanced structure for everyday wear.',
    fit: 'Structured 6-panel crown, hidden strapback closure',
    fabric: '100% Heavy Twill Cotton with contrast suede-touch brim',
  },
  {
    id: 'cap-boston-heritage',
    name: 'Boston Cap',
    subtitle: 'Cap',
    priceEgp: 310,
    image: '/assets/cap-forest.png',
    category: 'cutting',
    colorName: 'Forest Pine',
    description:
      'Deep pine-dyed heavyweight cotton cut with crisp six-panel geometry and pre-curved visor engineered to hold its line.',
    fit: 'Classic medium crown, tonal metal clasp',
    fabric: '100% Brushed Cotton Twill',
  },
  {
    id: 'cap-no-time-black',
    name: 'CAPITAL Matte Black',
    subtitle: 'Cap',
    priceEgp: 330,
    image: '/assets/cap-black.png',
    category: 'polo',
    colorName: 'Matte Black',
    badge: 'Limited edition',
    description:
      'Our flagship tonal black edition with enzyme-washed depth, subtle stitched paneling, and an all-day featherlight sweatband.',
    fit: 'Universal adjustable strap (54–62 cm)',
    fabric: '100% Premium Combed Cotton Twill',
  },
  {
    id: 'cap-polo-sky',
    name: 'CAPITAL Sky Cotton',
    subtitle: 'Cap',
    priceEgp: 320,
    image: '/assets/cap-sky.png',
    category: 'polo',
    colorName: 'Washed Sky Blue',
    badge: 'Limited edition',
    description:
      'Sun-washed sky blue cotton twill with soft breathable eyelets—crafted for bright Cairo days and effortless monochrome fits.',
    fit: 'Universal adjustable strap (54–62 cm)',
    fabric: '100% Soft-Wash Egyptian Cotton',
  },
  {
    id: 'cap-nerdy-sand',
    name: 'CAPITAL Desert Sand',
    subtitle: 'Cap',
    priceEgp: 320,
    image: '/assets/cap-sand.png',
    category: 'cotton',
    colorName: 'Warm Sand Beige',
    badge: 'Limited edition',
    description:
      'Warm desert sand colorway washed for a broken-in hand feel straight out of the box with reinforced six-row brim stitching.',
    fit: 'Universal adjustable strap (54–62 cm)',
    fabric: '100% Combed Egyptian Cotton Twill',
  },
  {
    id: 'cap-florida-burgundy',
    name: 'Florida Cotton',
    subtitle: 'Cap',
    priceEgp: 310,
    image: '/assets/cap-burgundy.png',
    category: 'cutting',
    colorName: 'Washed Burgundy',
    description:
      'Rich sun-faded burgundy twill cut for relaxed coastal styling with soft inner taping and breathable crown ventilation.',
    fit: 'Low-profile relaxed fit, brass slider strap',
    fabric: '100% Garment-Washed Cotton',
  },
];

export const BEST_SELLER_IDS = [
  'cap-sri-lanka',
  'cap-ymr-track',
  'cap-limited-1938',
  'cap-boston-heritage',
  'cap-legends-navy',
  'cap-florida-burgundy',
];

export const LIFESTYLE_TILES: LifestyleTile[] = [
  {
    id: 'tile-cotton',
    title: 'COTTON',
    category: 'cotton',
    image: '/assets/tile-cotton.jpg',
    alt: 'Editorial lookbook featuring CAPITAL Cotton cap outdoors in natural sunlight',
  },
  {
    id: 'tile-polo',
    title: 'POLO',
    category: 'polo',
    image: '/assets/tile-polo.jpg',
    alt: 'Editorial duo wearing matte black CAPITAL Polo caps and heavyweight hoodies',
  },
  {
    id: 'tile-stock',
    title: 'STOCK',
    category: 'stock',
    image: '/assets/tile-stock.jpg',
    alt: 'Curated CAPITAL Stock editions styled on indigo denim and neutral stone',
  },
  {
    id: 'tile-cutting',
    title: 'CUTTING',
    category: 'cutting',
    image: '/assets/tile-cutting.jpg',
    alt: 'Overhead flatlay of CAPITAL Cutting series caps arranged in studio light',
  },
];

export const APPROACH_FEATURES: FeatureItem[] = [
  {
    id: 'feat-cotton',
    title: 'Premium Cotton',
    description: 'Carefully selected materials',
    icon: 'cotton',
  },
  {
    id: 'feat-style',
    title: 'Unique Style',
    description: 'Stand out from the crowd',
    icon: 'style',
  },
  {
    id: 'feat-comfort',
    title: 'Everyday Comfort',
    description: 'Breathable fit built for all-day wear',
    icon: 'comfort',
  },
  {
    id: 'feat-one-of-one',
    title: 'One of One',
    description: 'No one else has your cap',
    icon: 'unique',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-delivery',
    question: 'Do you deliver across Egypt?',
    answer:
      'Yes, to every governorate with QP Express. The rate depends on the governorate, and shipping is free over 1,200 EGP.',
  },
  {
    id: 'faq-size',
    question: 'How do I choose the right cap?',
    answer:
      'Choose unstructured cotton dad caps for a relaxed, low-profile drape, or our structured Legends silhouette for a crisper front crown. Every product page notes the crown height and fabric weight.',
  },
  {
    id: 'faq-adjustable',
    question: 'Are the caps adjustable?',
    answer:
      'Yes. All CAPITAL caps feature an adjustable strapback with a brushed metal or brass clasp that comfortably fits head circumferences from 54 cm to 62 cm.',
  },
  {
    id: 'faq-returns',
    question: 'Can I exchange or return my cap?',
    answer:
      'You can request an exchange or return within 14 days of delivery as long as the cap is unworn with original tags and rigid shipping box intact.',
  },
  {
    id: 'faq-tracking',
    question: 'How can I track my order?',
    answer:
      'As soon as your order leaves our Cairo studio, you receive an SMS and WhatsApp link with live QP Express tracking updates right to your door.',
  },
  {
    id: 'faq-payment',
    question: 'What payment methods do you accept?',
    answer:
      'We accept Cash on Delivery (COD) nationwide, Visa & Mastercard online payments, Apple Pay, and InstaPay transfers.',
  },
];

export const EGYPT_GOVERNORATES = [
  'Cairo',
  'Giza',
  'Alexandria',
  'New Cairo / 5th Settlement',
  'Sheikh Zayed / 6th of October',
  'Mansoura',
  'Tanta',
  'Port Said',
  'Hurghada',
  'Sharm El Sheikh',
  'Luxor',
  'Aswan',
];
