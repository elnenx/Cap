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
  gradientFrom: string;
  gradientTo: string;
  titleColor: string;
  badgeBorder: string;
  badgeChipBg: string;
  badgeChipText: string;
  badgeText: string;
  cubeTopStart: string;
  cubeTopEnd: string;
  cubeLeftStart: string;
  cubeLeftMid: string;
  cubeRightStart: string;
  cubeRightMid: string;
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

export const BRAND_NAME = 'كابيتال';
export const FOOTER_WORD = 'كابات';
export const FREE_SHIPPING_THRESHOLD_EGP = 1200;
export const STANDARD_SHIPPING_EGP = 65;

export const HERO_THEMES: HeroTheme[] = [
  {
    id: 'black',
    label: 'أسود',
    productId: 'cap-no-time-black',
    image: '/assets/cap-black.png',
    gradientFrom: '#F0F0F2',
    gradientTo: '#BDBDC2',
    titleColor: '#66666A',
    badgeBorder: 'rgba(102, 102, 106, 0.3)',
    badgeChipBg: '#7A7A80',
    badgeChipText: '#FFFFFF',
    badgeText: '#47474B',
    cubeTopStart: 'rgba(255, 255, 255, 0.96)',
    cubeTopEnd: 'rgba(232, 232, 238, 0.88)',
    cubeLeftStart: 'rgba(246, 246, 250, 0.85)',
    cubeLeftMid: 'rgba(216, 216, 222, 0.55)',
    cubeRightStart: 'rgba(176, 176, 184, 0.72)',
    cubeRightMid: 'rgba(196, 196, 204, 0.44)',
    dotColor: '#2B2B2F',
  },
  {
    id: 'sky',
    label: 'سماوي',
    productId: 'cap-polo-sky',
    image: '/assets/cap-sky.png',
    gradientFrom: '#F5FBFF',
    gradientTo: '#C7E6FA',
    titleColor: '#6DB3E5',
    badgeBorder: 'rgba(116, 183, 230, 0.46)',
    badgeChipBg: '#7CBCE8',
    badgeChipText: '#FFFFFF',
    badgeText: '#4379A2',
    cubeTopStart: 'rgba(255, 255, 255, 0.96)',
    cubeTopEnd: 'rgba(226, 243, 254, 0.9)',
    cubeLeftStart: 'rgba(244, 251, 255, 0.86)',
    cubeLeftMid: 'rgba(205, 234, 252, 0.58)',
    cubeRightStart: 'rgba(166, 214, 246, 0.68)',
    cubeRightMid: 'rgba(194, 228, 250, 0.44)',
    dotColor: '#9CCBEF',
  },
  {
    id: 'sand',
    label: 'بيج رملي',
    productId: 'cap-nerdy-sand',
    image: '/assets/cap-sand.png',
    gradientFrom: '#FBF8F2',
    gradientTo: '#E4D1B3',
    titleColor: '#CEB48F',
    badgeBorder: 'rgba(203, 178, 142, 0.48)',
    badgeChipBg: '#C4AB89',
    badgeChipText: '#FFFFFF',
    badgeText: '#826C4F',
    cubeTopStart: 'rgba(255, 253, 249, 0.96)',
    cubeTopEnd: 'rgba(242, 231, 213, 0.9)',
    cubeLeftStart: 'rgba(250, 244, 235, 0.86)',
    cubeLeftMid: 'rgba(232, 215, 189, 0.58)',
    cubeRightStart: 'rgba(209, 186, 152, 0.68)',
    cubeRightMid: 'rgba(226, 208, 180, 0.44)',
    dotColor: '#DFC7A5',
  },
];

export const PRODUCTS: CapProduct[] = [
  {
    id: 'cap-sri-lanka',
    name: 'سريلانكا',
    subtitle: 'كاب',
    priceEgp: 310,
    image: '/assets/cap-espresso.png',
    category: 'cotton',
    colorName: 'إسبريسو مغسول',
    badge: 'الأكثر مبيعاً',
    description:
      'قطن تويل مصبوغ ومغسول بملمس ناعم وقصّة مريحة تناسب اللبس اليومي طوال السنة.',
    fit: 'قصّة 6 ألواح مرنة مع قفل معدني قابل للتعديل (54–61 سم)',
    fabric: 'قطن مصري ممشط 100%، وزن 290 جم',
  },
  {
    id: 'cap-ymr-track',
    name: 'تراك كلوب',
    subtitle: 'كاب',
    priceEgp: 290,
    image: '/assets/cap-cream.png',
    category: 'stock',
    colorName: 'كريمي فينتاج',
    badge: 'الأكثر مبيعاً',
    description:
      'تصميم رياضي خفيف بلون كريمي هادئ مع خياطة دقيقة وفتحات تهوية مريحة.',
    fit: 'مقاس متوسط وحافة منحنية مع شريط خلفي سريع الضبط',
    fabric: 'قطن عضوي مغسول 100% مع بطانة تمتص الرطوبة',
  },
  {
    id: 'cap-limited-1938',
    name: 'إصدار محدود 1938',
    subtitle: 'كاب',
    priceEgp: 340,
    image: '/assets/cap-charcoal.png',
    category: 'originals',
    colorName: 'فحمي فينتاج',
    badge: 'إصدار محدود',
    description:
      'خامة قطن فحمي مغسول بتطريز أبيض بارز وتفاصيل عتيقة مختارة من شركاء معتمدين.',
    fit: 'قصّة مريحة منخفضة مع قفل ستانلس مطفي',
    fabric: 'قطن ثقيل مغسول بالحجر 100%',
  },
  {
    id: 'cap-legends-navy',
    name: 'الأساطير ثنائي اللون',
    subtitle: 'كاب',
    priceEgp: 330,
    image: '/assets/cap-legends.png',
    category: 'legends',
    colorName: 'كحلي غامق / بيج',
    badge: 'كولكشن جديد',
    description:
      'تاج كحلي عميق مع مقدمة بيج دافئة من كولكشن الأساطير، ثبات ممتاز وأناقة يومية.',
    fit: 'قصّة متماسكة من 6 ألواح وقفل خلفي مخفي',
    fabric: 'قطن تويل ثقيل 100% مع مقدمة بملمس شمواه ناعم',
  },
  {
    id: 'cap-boston-heritage',
    name: 'بوسطن كلاسيك',
    subtitle: 'كاب',
    priceEgp: 310,
    image: '/assets/cap-forest.png',
    category: 'cutting',
    colorName: 'أخضر زيتي داكن',
    description:
      'لون أخضر داكن بقصّة هندسية متوازنة وحافة مقوّسة تحافظ على شكلها مع الاستخدام.',
    fit: 'مقاس كلاسيكي وقفل معدني مطابق للون',
    fabric: 'قطن تويل ناعم 100%',
  },
  {
    id: 'cap-no-time-black',
    name: 'كابيتال أسود مطفي',
    subtitle: 'كاب',
    priceEgp: 330,
    image: '/assets/cap-black.png',
    category: 'polo',
    colorName: 'أسود مطفي',
    badge: 'إصدار محدود',
    description:
      'الإصدار الأيقوني الأسود المطفي بتقفيل متقن وخفة مثالية للبس طوال اليوم.',
    fit: 'حزام خلفي قابل للتعديل لجميع المقاسات (54–62 سم)',
    fabric: 'قطن مصري ممشط فاخر 100%',
  },
  {
    id: 'cap-polo-sky',
    name: 'كابيتال سماوي',
    subtitle: 'كاب',
    priceEgp: 320,
    image: '/assets/cap-sky.png',
    category: 'polo',
    colorName: 'أزرق سماوي مغسول',
    badge: 'إصدار محدود',
    description:
      'أزرق سماوي هادئ من القطن المغسول بفتحات تهوية عملية لأجواء الصيف واللبس الكاجوال.',
    fit: 'حزام خلفي قابل للتعديل لجميع المقاسات (54–62 سم)',
    fabric: 'قطن مصري مغسول ناعم 100%',
  },
  {
    id: 'cap-nerdy-sand',
    name: 'كابيتال بيج رملي',
    subtitle: 'كاب',
    priceEgp: 320,
    image: '/assets/cap-sand.png',
    category: 'cotton',
    colorName: 'بيج رملي دافئ',
    badge: 'إصدار محدود',
    description:
      'لون بيج رملي دافئ بملمس ناعم وخياطة مقوّاة من ستة صفوف على الحافة الأمامية.',
    fit: 'حزام خلفي قابل للتعديل لجميع المقاسات (54–62 سم)',
    fabric: 'قطن مصري ممشط 100%',
  },
  {
    id: 'cap-florida-burgundy',
    name: 'فلوريدا قطن',
    subtitle: 'كاب',
    priceEgp: 310,
    image: '/assets/cap-burgundy.png',
    category: 'cutting',
    colorName: 'نبيتي مغسول',
    description:
      'قطن نبيتي بدرجة هادئة وقصّة مريحة تمنحك مظهراً مختلفاً وأنيقاً في كل وقت.',
    fit: 'قصّة مريحة منخفضة مع قفل نحاسي',
    fabric: 'قطن مغسول 100%',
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
    title: 'قطن',
    category: 'cotton',
    image: '/assets/tile-cotton.jpg',
    alt: 'جلسة تصوير خارجية لكاب كابيتال قطن تحت ضوء الشمس',
  },
  {
    id: 'tile-polo',
    title: 'بولو',
    category: 'polo',
    image: '/assets/tile-polo.jpg',
    alt: 'إطلالة كاب كابيتال بولو أسود مطفي بستايل عصري',
  },
  {
    id: 'tile-stock',
    title: 'ستوك',
    category: 'stock',
    image: '/assets/tile-stock.jpg',
    alt: 'مجموعة كابات ستوك مختارة من كابيتال على خلفية جينز',
  },
  {
    id: 'tile-cutting',
    title: 'قصّات',
    category: 'cutting',
    image: '/assets/tile-cutting.jpg',
    alt: 'تشكيلة قصّات كابيتال المصورة في الاستوديو',
  },
];

export const APPROACH_FEATURES: FeatureItem[] = [
  {
    id: 'feat-cotton',
    title: 'قطن فاخر',
    description: 'خامات مختارة بعناية فائقة',
    icon: 'cotton',
  },
  {
    id: 'feat-style',
    title: 'ستايل مميز',
    description: 'خليك مختلف وسط الكل',
    icon: 'style',
  },
  {
    id: 'feat-comfort',
    title: 'راحة طول اليوم',
    description: 'خامة خفيفة وتهوية مريحة للاستخدام اليومي',
    icon: 'comfort',
  },
  {
    id: 'feat-one-of-one',
    title: 'قطعة فريدة',
    description: 'محدش لابس نفس الكاب بتاعك',
    icon: 'unique',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-delivery',
    question: 'هل التوصيل متاح لكل محافظات مصر؟',
    answer:
      'نعم، نوصل لكل محافظات مصر مع QP Express. تكلفة الشحن تعتمد على المحافظة، والشحن مجاني للطلبات فوق 1,200 ج.م.',
  },
  {
    id: 'faq-size',
    question: 'إزاي أختار الكاب المناسب ليا؟',
    answer:
      'اختار كابات القطن المرنة للبس الكاجوال الخفيف، أو كولكشن الأساطير لو بتفضل شكل أمامي ثابت ومنظم. كل منتج موضح فيه نوع الخامة والقصّة بالتفصيل.',
  },
  {
    id: 'faq-adjustable',
    question: 'هل الكابات قابلة لتعديل المقاس؟',
    answer:
      'نعم، كل كابات كابيتال مزودة بحزام خلفي مع قفل معدني متين يناسب مقاسات الرأس من 54 سم حتى 62 سم براحة تامة.',
  },
  {
    id: 'faq-returns',
    question: 'هل ممكن أستبدل أو أرجّع الكاب؟',
    answer:
      'طبعاً، تقدر تطلب استبدال أو استرجاع خلال 14 يوم من الاستلام بشرط يكون الكاب بحالته الأصلية ولم يُستخدم مع الكرتونة المحكمة.',
  },
  {
    id: 'faq-tracking',
    question: 'إزاي أتابع حالة طلبي؟',
    answer:
      'بمجرد خروج طلبك من الاستوديو في القاهرة، بنبعتلك رسالة SMS وواتساب فيها رابط تتبع مباشر مع شركة الشحن لحد باب البيت.',
  },
  {
    id: 'faq-payment',
    question: 'إيه طرق الدفع المتاحة؟',
    answer:
      'متاح الدفع عند الاستلام في كل المحافظات، بالإضافة للدفع بالبطاقة البنكية (فيزا / ماستركارد) أو إنستاباي.',
  },
];

export const EGYPT_GOVERNORATES = [
  'القاهرة',
  'الجيزة',
  'الإسكندرية',
  'التجمع الخامس / القاهرة الجديدة',
  'الشيخ زايد / 6 أكتوبر',
  'المنصورة',
  'طنطا',
  'بورسعيد',
  'الغردقة',
  'شرم الشيخ',
  'الأقصر',
  'أسوان',
];
