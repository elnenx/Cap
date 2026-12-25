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
  isDark?: boolean;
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

export const BRAND_NAME = 'ELNENX';
export const FOOTER_WORD = 'CAPS';
export const FREE_SHIPPING_THRESHOLD_EGP = 1200;
export const STANDARD_SHIPPING_EGP = 65;

export const HERO_THEMES: HeroTheme[] = [
  {
    id: 'black',
    label: 'Black',
    productId: 'cap-no-time-black',
    image: '/assets/cap-black.png',
    isDark: true,
    gradientTop: '#232329',
    gradientMid: '#121216',
    gradientBottom: '#070709',
    titleColor: '#ECECF2',
    badgeBg: 'rgba(255, 255, 255, 0.1)',
    badgeBorder: 'rgba(255, 255, 255, 0.22)',
    badgeChipBg: '#FFFFFF',
    badgeChipText: '#09090B',
    badgeText: '#F4F4F6',
    cubeTopApex: '#1A1A20',
    cubeTopBase: '#42424C',
    cubeLeftTop: '#32323B',
    cubeLeftBottom: '#15151A',
    cubeRightTop: '#0E0E12',
    cubeRightBottom: '#060608',
    cubeEdge: 'rgba(255, 255, 255, 0.42)',
    dotColor: '#060608',
  },
  {
    id: 'sky',
    label: 'Sky',
    productId: 'cap-polo-sky',
    image: '/assets/cap-sky.png',
    isDark: false,
    gradientTop: '#FBFDFE',
    gradientMid: '#DCEFFB',
    gradientBottom: '#C0E2F8',
    titleColor: '#6EAEE0',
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
    isDark: false,
    gradientTop: '#FCFBF8',
    gradientMid: '#EDE1CE',
    gradientBottom: '#DECBA9',
    titleColor: '#CEB48E',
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
    id: 'cap-no-time-black',
    name: 'Rebel Riot Cutting',
    subtitle: 'Distressed Rap Cap',
    priceEgp: 360,
    image: '/assets/cap-black.png',
    category: 'cutting',
    colorName: 'Obsidian Jet Black',
    badge: 'Limited edition',
    description:
      'Flagship jet-black ELNENX cutting cap with raw slashed brim distress, frayed denim patch, gothic raised embroidery, and matte silver piercing rings.',
    fit: 'Unstructured 6-panel street fit, metal buckle strap (54–62 cm)',
    fabric: '100% Heavyweight Obsidian Cotton Twill, 320 GSM',
  },
  {
    id: 'cap-limited-1938',
    name: 'Limited Edition Cutting',
    subtitle: 'Distressed Rap Cap',
    priceEgp: 350,
    image: '/assets/cap-charcoal.png',
    category: 'originals',
    colorName: 'Onyx Washed Denim',
    badge: 'Limited run',
    description:
      'Heavy-wash onyx canvas featuring raw shredded visor cuts, triple silver brim rings, and bold cracked archival streetwear lettering.',
    fit: 'Relaxed low-crown street fit, brushed steel slider',
    fabric: '100% Heavyweight Stone-Washed Denim Cotton',
  },
  {
    id: 'cap-polo-sky',
    name: 'Raw Urban Sky',
    subtitle: 'Distressed Rap Cap',
    priceEgp: 340,
    image: '/assets/cap-sky.png',
    category: 'polo',
    colorName: 'Washed Sky Cutting',
    badge: 'Limited edition',
    description:
      'Sun-washed sky-blue distressed cutting cap with torn unruly visor patch, metal grommet detail, and heavy gothic embroidery.',
    fit: 'Universal adjustable strap (54–62 cm)',
    fabric: '100% Heavyweight Washed Egyptian Cotton',
  },
  {
    id: 'cap-nerdy-sand',
    name: 'Rebel Youth Sand',
    subtitle: 'Distressed Rap Cap',
    priceEgp: 340,
    image: '/assets/cap-sand.png',
    category: 'cotton',
    colorName: 'Desert Sand Cutting',
    badge: 'Limited edition',
    description:
      'Warm desert sand cutting cap with hand-frayed brim slashes, exposed threads, and bold matte black 3D street script across the crown.',
    fit: 'Universal adjustable strap (54–62 cm)',
    fabric: '100% Combed Heavy Cotton Twill',
  },
  {
    id: 'cap-legends-navy',
    name: 'Gothic Beatz Legends',
    subtitle: 'Two-Tone Cutting Cap',
    priceEgp: 350,
    image: '/assets/cap-legends.png',
    category: 'legends',
    colorName: 'Midnight Navy / Slashed Sand',
    badge: 'New collection',
    description:
      'Deep midnight navy crown with raw contrast panel stitching, bone-white gothic embroidery, and a slashed sand-beige curved visor.',
    fit: 'Structured 6-panel street crown, hidden strapback closure',
    fabric: '100% Heavy Twill Cotton with distressed contrast brim',
  },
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
    id: 'cap-florida-burgundy',
    name: 'Florida Cotton',
    subtitle: 'Cap',
    priceEgp: 310,
    image: '/assets/cap-burgundy.png',
    category: 'cutting',
    colorName: 'Washed Burgundy',
    description:
      'Rich sun-faded burgundy twill cut for relaxed street styling with soft inner taping and breathable crown ventilation.',
    fit: 'Low-profile relaxed fit, brass slider strap',
    fabric: '100% Garment-Washed Cotton',
  },
];

export const BEST_SELLER_IDS = [
  'cap-no-time-black',
  'cap-limited-1938',
  'cap-legends-navy',
  'cap-nerdy-sand',
  'cap-polo-sky',
  'cap-sri-lanka',
];

export const LIFESTYLE_TILES: LifestyleTile[] = [
  {
    id: 'tile-cotton',
    title: 'COTTON',
    category: 'cotton',
    image: '/assets/tile-cotton.jpg',
    alt: 'Editorial lookbook featuring ELNENX Cotton cap outdoors in natural sunlight',
  },
  {
    id: 'tile-polo',
    title: 'POLO',
    category: 'polo',
    image: '/assets/tile-polo.jpg',
    alt: 'Editorial duo wearing jet black ELNENX streetwear caps and heavyweight hoodies',
  },
  {
    id: 'tile-stock',
    title: 'STOCK',
    category: 'stock',
    image: '/assets/tile-stock.jpg',
    alt: 'Curated ELNENX Stock editions styled on indigo denim and neutral stone',
  },
  {
    id: 'tile-cutting',
    title: 'CUTTING',
    category: 'cutting',
    image: '/assets/tile-cutting.jpg',
    alt: 'Overhead flatlay of ELNENX Cutting series distressed rap caps in studio light',
  },
];

export const APPROACH_FEATURES: FeatureItem[] = [
  {
    id: 'feat-cotton',
    title: 'Heavyweight Cotton',
    description: 'Raw distressed & washed materials',
    icon: 'cotton',
  },
  {
    id: 'feat-style',
    title: 'Streetwear Cutting',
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
    description: 'Hand-finished distressing on every drop',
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
      'Choose unstructured cutting rap caps for a relaxed, frayed street silhouette, or our structured Legends series for a crisper front crown. Every product page notes the crown height and fabric weight.',
  },
  {
    id: 'faq-adjustable',
    question: 'Are the caps adjustable?',
    answer:
      'Yes. All ELNENX caps feature an adjustable strapback with a brushed metal or brass clasp that comfortably fits head circumferences from 54 cm to 62 cm.',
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
