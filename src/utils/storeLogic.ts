import {
  CapProduct,
  FREE_SHIPPING_THRESHOLD_EGP,
  ProductCategory,
  STANDARD_SHIPPING_EGP,
} from '../data/catalog';

export interface CartItem {
  product: CapProduct;
  quantity: number;
}

export interface CartSummary {
  itemCount: number;
  subtotalEgp: number;
  shippingEgp: number;
  totalEgp: number;
  qualifiesForFreeShipping: boolean;
  amountToFreeShippingEgp: number;
}

export interface CheckoutFormInput {
  fullName: string;
  phone: string;
  governorate: string;
  address: string;
  paymentMethod: 'cod' | 'card' | 'instapay';
}

export interface CheckoutValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof CheckoutFormInput, string>>;
}

export function formatEGP(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, amount) : 0;
  return `LE ${safe.toFixed(2)}`;
}

export function getNextThemeIndex(currentIndex: number, total: number): number {
  if (total <= 0) return 0;
  return ((currentIndex + 1) % total + total) % total;
}

export function addCartItem(
  items: CartItem[],
  product: CapProduct,
  quantity = 1
): CartItem[] {
  const qty = Math.max(1, Math.floor(quantity));
  const existing = items.find((item) => item.product.id === product.id);
  if (existing) {
    return items.map((item) =>
      item.product.id === product.id
        ? { ...item, quantity: item.quantity + qty }
        : item
    );
  }
  return [...items, { product, quantity: qty }];
}

export function updateCartQuantity(
  items: CartItem[],
  productId: string,
  delta: number
): CartItem[] {
  return items
    .map((item) =>
      item.product.id === productId
        ? { ...item, quantity: item.quantity + delta }
        : item
    )
    .filter((item) => item.quantity > 0);
}

export function removeCartItem(
  items: CartItem[],
  productId: string
): CartItem[] {
  return items.filter((item) => item.product.id !== productId);
}

export function calculateCartSummary(items: CartItem[]): CartSummary {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotalEgp = items.reduce(
    (sum, item) => sum + item.product.priceEgp * item.quantity,
    0
  );
  const qualifiesForFreeShipping =
    subtotalEgp >= FREE_SHIPPING_THRESHOLD_EGP;
  const shippingEgp =
    itemCount === 0
      ? 0
      : qualifiesForFreeShipping
      ? 0
      : STANDARD_SHIPPING_EGP;
  const amountToFreeShippingEgp = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD_EGP - subtotalEgp
  );

  return {
    itemCount,
    subtotalEgp,
    shippingEgp,
    totalEgp: subtotalEgp + shippingEgp,
    qualifiesForFreeShipping,
    amountToFreeShippingEgp,
  };
}

export function filterProductsByCategory(
  products: CapProduct[],
  category: ProductCategory
): CapProduct[] {
  if (category === 'all') return products;
  return products.filter((p) => p.category === category);
}

export function validateCheckoutForm(
  input: CheckoutFormInput
): CheckoutValidationResult {
  const errors: Partial<Record<keyof CheckoutFormInput, string>> = {};

  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const normalizedPhone = input.phone.replace(/[\s\-()]/g, '');
  if (!/^(\+?20)?0?1[0125]\d{8}$/.test(normalizedPhone)) {
    errors.phone = 'Enter a valid Egyptian mobile number (e.g. 01012345678).';
  }

  if (!input.governorate.trim()) {
    errors.governorate = 'Please select your governorate.';
  }

  if (!input.address.trim() || input.address.trim().length < 8) {
    errors.address = 'Please enter your full street address and building details.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
