import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import {
  BRAND_NAME,
  CapProduct,
  EGYPT_GOVERNORATES,
  FREE_SHIPPING_THRESHOLD_EGP,
  PRODUCTS,
  ProductCategory,
} from '../data/catalog';
import {
  CartItem,
  CheckoutFormInput,
  calculateCartSummary,
  filterProductsByCategory,
  formatEGP,
  validateCheckoutForm,
} from '../utils/storeLogic';
import { InfoModalType } from './FaqAndFooterSection';

/* -------------------------------------------------------------------------- */
/* 1. Navigation Menu Drawer                                                  */
/* -------------------------------------------------------------------------- */

interface MenuDrawerProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (targetId: string) => void;
  onOpenCatalog: (category?: ProductCategory) => void;
  onOpenInfo: (topic: InfoModalType) => void;
}

export const MenuDrawer: React.FC<MenuDrawerProps> = ({
  open,
  onClose,
  onNavigate,
  onOpenCatalog,
  onOpenInfo,
}) => {
  const navLinks = [
    { label: 'Home', action: () => onNavigate('hero') },
    { label: 'For the Legends', action: () => onNavigate('legends') },
    { label: 'Egypt Wide Shipping', action: () => onNavigate('shipping') },
    { label: 'Original Brands', action: () => onNavigate('originals') },
    { label: 'Best Sellers', action: () => onNavigate('bestsellers') },
    { label: 'Collections', action: () => onNavigate('collections') },
    { label: 'Our Approach', action: () => onNavigate('approach') },
    { label: 'FAQ', action: () => onNavigate('faq') },
  ];

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation menu"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/30 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-[360px] flex-col justify-between bg-[#FCFCFC] p-6 shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between border-b border-black/[0.06] pb-4">
                <span className="text-[16px] font-extrabold tracking-[0.02em] text-[#0A0A0A]">
                  {BRAND_NAME}
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F3F3F5] text-[#0A0A0A] hover:bg-[#E6E6EA]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="mt-6 flex flex-col gap-1">
                {navLinks.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      onClose();
                      item.action();
                    }}
                    className="rounded-xl px-3 py-3 text-left text-[18px] font-semibold tracking-[-0.02em] text-[#0A0A0A] transition-colors hover:bg-[#F3F3F5]"
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>

            <div className="space-y-3 border-t border-black/[0.06] pt-5">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenCatalog('all');
                }}
                className="inline-flex h-12 w-full items-center justify-center rounded-full bg-[#0A5CFF] px-6 text-[15px] font-semibold text-white transition-colors hover:bg-[#004CE6]"
              >
                Browse All Caps
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenInfo('shipping');
                }}
                className="inline-flex h-11 w-full items-center justify-center rounded-full bg-[#EEEEEE] px-6 text-[14px] font-semibold text-[#0A0A0A] transition-colors hover:bg-[#E2E2E4]"
              >
                Egypt-Wide Delivery Info
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. Cart & Checkout Slide-Over Drawer                                       */
/* -------------------------------------------------------------------------- */

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onBrowseCatalog: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onBrowseCatalog,
}) => {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [orderRef, setOrderRef] = useState('');
  const [form, setForm] = useState<CheckoutFormInput>({
    fullName: '',
    phone: '',
    governorate: 'Cairo',
    address: '',
    paymentMethod: 'cod',
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof CheckoutFormInput, string>>
  >({});

  const summary = calculateCartSummary(items);
  const progressPct = Math.min(
    100,
    Math.round((summary.subtotalEgp / FREE_SHIPPING_THRESHOLD_EGP) * 100)
  );

  const handleClose = () => {
    if (step === 'confirmed') {
      setStep('bag');
    }
    onClose();
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateCheckoutForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    const code = `CAP-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderRef(code);
    onClearCart();
    setStep('confirmed');
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping bag"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/35 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-[420px] flex-col bg-[#FCFCFC] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-black/[0.06] px-6 py-4">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-[#0A0A0A]" />
                <h2 className="text-[17px] font-bold tracking-[-0.02em] text-[#0A0A0A]">
                  {step === 'bag'
                    ? `Your Bag (${summary.itemCount})`
                    : step === 'checkout'
                    ? 'Egypt Express Checkout'
                    : 'Order Confirmed'}
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close shopping bag"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F3F3F5] text-[#0A0A0A] hover:bg-[#E6E6EA]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Free shipping progress banner */}
            {step === 'bag' && items.length > 0 && (
              <div className="border-b border-black/[0.06] bg-[#F7F7F7] px-6 py-3">
                <div className="flex items-center justify-between text-[12.5px] font-medium text-[#0A0A0A]">
                  <span className="inline-flex items-center gap-1.5">
                    <Truck className="h-4 w-4 text-[#0A5CFF]" />
                    {summary.qualifiesForFreeShipping
                      ? 'You unlocked Free QP Express shipping!'
                      : `Add ${formatEGP(summary.amountToFreeShippingEgp)} more for free shipping`}
                  </span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-black/[0.08]">
                  <div
                    className="h-full rounded-full bg-[#0A5CFF] transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            )}

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {step === 'confirmed' ? (
                <div className="flex flex-col items-center py-10 text-center">
                  <CheckCircle2 className="h-14 w-14 text-[#0A5CFF]" strokeWidth={1.7} />
                  <h3 className="mt-4 text-[24px] font-bold tracking-[-0.03em] text-[#0A0A0A]">
                    Order {orderRef} Confirmed
                  </h3>
                  <p className="mt-2 max-w-[300px] text-[14.5px] leading-relaxed text-[#6B6B6B]">
                    Thank you, {form.fullName}. Your CAPITAL caps are being packed in rigid boxes for QP Express delivery to {form.governorate}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setStep('bag');
                      onClose();
                    }}
                    className="mt-7 inline-flex h-12 items-center justify-center rounded-full bg-[#0A0A0A] px-7 text-[14.5px] font-semibold text-white hover:bg-black/85"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : step === 'checkout' ? (
                <form
                  id="capital-checkout-form"
                  onSubmit={handlePlaceOrder}
                  noValidate
                  className="space-y-4"
                >
                  <div>
                    <label
                      htmlFor="checkout-name"
                      className="block text-[13px] font-semibold text-[#0A0A0A]"
                    >
                      Full Name
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, fullName: e.target.value }))
                      }
                      placeholder="e.g. Karim Mansour"
                      className="mt-1.5 h-11 w-full rounded-xl border border-black/10 bg-white px-3.5 text-[14px] text-[#0A0A0A] focus:border-[#0A5CFF] focus:outline-none"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-[12px] text-red-600">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-phone"
                      className="block text-[13px] font-semibold text-[#0A0A0A]"
                    >
                      Egyptian Mobile Number
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      placeholder="01012345678"
                      className="mt-1.5 h-11 w-full rounded-xl border border-black/10 bg-white px-3.5 text-[14px] text-[#0A0A0A] focus:border-[#0A5CFF] focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-[12px] text-red-600">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-gov"
                      className="block text-[13px] font-semibold text-[#0A0A0A]"
                    >
                      Governorate
                    </label>
                    <select
                      id="checkout-gov"
                      value={form.governorate}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          governorate: e.target.value,
                        }))
                      }
                      className="mt-1.5 h-11 w-full rounded-xl border border-black/10 bg-white px-3.5 text-[14px] text-[#0A0A0A] focus:border-[#0A5CFF] focus:outline-none"
                    >
                      {EGYPT_GOVERNORATES.map((gov) => (
                        <option key={gov} value={gov}>
                          {gov}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-address"
                      className="block text-[13px] font-semibold text-[#0A0A0A]"
                    >
                      Delivery Address
                    </label>
                    <textarea
                      id="checkout-address"
                      rows={2}
                      value={form.address}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, address: e.target.value }))
                      }
                      placeholder="Street, building, floor, apartment"
                      className="mt-1.5 w-full rounded-xl border border-black/10 bg-white p-3.5 text-[14px] text-[#0A0A0A] focus:border-[#0A5CFF] focus:outline-none"
                    />
                    {errors.address && (
                      <p className="mt-1 text-[12px] text-red-600">{errors.address}</p>
                    )}
                  </div>

                  <div>
                    <span className="block text-[13px] font-semibold text-[#0A0A0A]">
                      Payment Method
                    </span>
                    <div className="mt-1.5 grid grid-cols-3 gap-2">
                      {[
                        { id: 'cod', label: 'Cash (COD)' },
                        { id: 'card', label: 'Card' },
                        { id: 'instapay', label: 'InstaPay' },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() =>
                            setForm((prev) => ({
                              ...prev,
                              paymentMethod: opt.id as CheckoutFormInput['paymentMethod'],
                            }))
                          }
                          className={`h-10 rounded-xl border text-[13px] font-semibold transition-colors ${
                            form.paymentMethod === opt.id
                              ? 'border-[#0A5CFF] bg-[#0A5CFF]/10 text-[#0A5CFF]'
                              : 'border-black/10 bg-white text-[#6B6B6B]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </form>
              ) : items.length === 0 ? (
                <div className="flex flex-col items-center py-14 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F3F3F5]">
                    <ShoppingBag className="h-7 w-7 text-[#6B6B6B]" />
                  </div>
                  <h3 className="mt-4 text-[18px] font-bold text-[#0A0A0A]">
                    Your bag is empty
                  </h3>
                  <p className="mt-1.5 max-w-[260px] text-[14px] text-[#6B6B6B]">
                    Explore our limited edition caps crafted for everyday comfort.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onBrowseCatalog();
                    }}
                    className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-[#0A5CFF] px-6 text-[14px] font-semibold text-white hover:bg-[#004CE6]"
                  >
                    Shop Best Sellers
                  </button>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map(({ product, quantity }) => (
                    <li
                      key={product.id}
                      className="flex items-center gap-4 rounded-[18px] bg-[#F7F7F7] p-3.5"
                    >
                      <div className="h-20 w-20 shrink-0 rounded-xl bg-[#ECECEF] p-2">
                        <img
                          src={product.image}
                          alt={product.name}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="truncate text-[15px] font-semibold text-[#0A0A0A]">
                          {product.name}
                        </h4>
                        <p className="text-[12.5px] text-[#6B6B6B]">
                          {product.colorName}
                        </p>
                        <p className="tabular-nums mt-1 text-[14px] font-semibold text-[#0A0A0A]">
                          {formatEGP(product.priceEgp * quantity)}
                        </p>

                        <div className="mt-2.5 flex items-center justify-between">
                          <div className="inline-flex items-center gap-2 rounded-full bg-white px-2 py-1 shadow-xs">
                            <button
                              type="button"
                              aria-label={`Decrease quantity of ${product.name}`}
                              onClick={() => onUpdateQty(product.id, -1)}
                              className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[#0A0A0A] hover:bg-[#F2F2F4]"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="tabular-nums min-w-[18px] text-center text-[13px] font-semibold">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              aria-label={`Increase quantity of ${product.name}`}
                              onClick={() => onUpdateQty(product.id, 1)}
                              className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[#0A0A0A] hover:bg-[#F2F2F4]"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <button
                            type="button"
                            aria-label={`Remove ${product.name} from bag`}
                            onClick={() => onRemoveItem(product.id)}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#6B6B6B] hover:bg-black/[0.05] hover:text-red-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer Totals & CTA */}
            {step !== 'confirmed' && items.length > 0 && (
              <div className="border-t border-black/[0.06] bg-white px-6 py-5">
                <div className="space-y-1.5 text-[14px]">
                  <div className="flex justify-between text-[#6B6B6B]">
                    <span>Subtotal</span>
                    <span className="tabular-nums font-medium text-[#0A0A0A]">
                      {formatEGP(summary.subtotalEgp)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#6B6B6B]">
                    <span>QP Express Shipping</span>
                    <span className="tabular-nums font-medium text-[#0A0A0A]">
                      {summary.shippingEgp === 0
                        ? 'Free'
                        : formatEGP(summary.shippingEgp)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 text-[16px] font-bold text-[#0A0A0A]">
                    <span>Total</span>
                    <span className="tabular-nums">
                      {formatEGP(summary.totalEgp)}
                    </span>
                  </div>
                </div>

                {step === 'bag' ? (
                  <button
                    type="button"
                    onClick={() => setStep('checkout')}
                    className="mt-4 inline-flex h-12 w-full items-center justify-center rounded-full bg-[#0A5CFF] px-6 text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(10,92,255,0.24)] transition-colors hover:bg-[#004CE6]"
                  >
                    Proceed to Checkout
                  </button>
                ) : (
                  <div className="mt-4 flex gap-2.5">
                    <button
                      type="button"
                      onClick={() => setStep('bag')}
                      className="inline-flex h-12 items-center justify-center rounded-full bg-[#EEEEEE] px-5 text-[14px] font-semibold text-[#0A0A0A] hover:bg-[#E2E2E4]"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      form="capital-checkout-form"
                      className="inline-flex h-12 flex-1 items-center justify-center rounded-full bg-[#0A5CFF] px-6 text-[15px] font-semibold text-white transition-colors hover:bg-[#004CE6]"
                    >
                      Place Order · {formatEGP(summary.totalEgp)}
                    </button>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. Catalog & Product Quick-View Modal                                      */
/* -------------------------------------------------------------------------- */

interface CatalogSheetProps {
  open: boolean;
  initialCategory: ProductCategory;
  selectedProduct: CapProduct | null;
  onClose: () => void;
  onSelectProduct: (product: CapProduct | null) => void;
  onAddToBag: (product: CapProduct) => void;
}

const CATEGORIES: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'All Caps' },
  { id: 'legends', label: 'Legends' },
  { id: 'originals', label: 'Originals' },
  { id: 'cotton', label: 'Cotton' },
  { id: 'polo', label: 'Polo' },
  { id: 'stock', label: 'Stock' },
  { id: 'cutting', label: 'Cutting' },
];

export const CatalogSheet: React.FC<CatalogSheetProps> = ({
  open,
  initialCategory,
  selectedProduct,
  onClose,
  onSelectProduct,
  onAddToBag,
}) => {
  const [category, setCategory] = useState<ProductCategory>(initialCategory);

  React.useEffect(() => {
    setCategory(initialCategory);
  }, [initialCategory, open]);

  const visibleProducts = filterProductsByCategory(PRODUCTS, category);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={selectedProduct ? selectedProduct.name : 'CAPITAL Catalog'}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex max-h-[88svh] w-full max-w-[920px] flex-col overflow-hidden rounded-t-[28px] bg-[#FCFCFC] shadow-2xl sm:rounded-[28px]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-black/[0.06] px-6 py-4">
              <div className="flex items-center gap-3">
                {selectedProduct && (
                  <button
                    type="button"
                    onClick={() => onSelectProduct(null)}
                    className="rounded-full bg-[#EEEEEE] px-3.5 py-1.5 text-[12.5px] font-semibold text-[#0A0A0A] hover:bg-[#E2E2E4]"
                  >
                    All Caps
                  </button>
                )}
                <h2 className="text-[18px] font-bold tracking-[-0.025em] text-[#0A0A0A]">
                  {selectedProduct ? selectedProduct.name : 'CAPITAL Collection'}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close catalog"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F3F3F5] text-[#0A0A0A] hover:bg-[#E6E6EA]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {selectedProduct ? (
              <div className="grid grid-cols-1 gap-6 overflow-y-auto p-6 md:grid-cols-2 md:items-center md:p-8">
                <div className="flex aspect-square items-center justify-center rounded-[20px] bg-[#F1F1F3] p-8">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain drop-shadow-[0_20px_24px_rgba(10,10,10,0.18)]"
                  />
                </div>
                <div className="flex flex-col items-start">
                  <span className="text-[12.5px] font-semibold uppercase tracking-[0.06em] text-[#6B6B6B]">
                    {selectedProduct.colorName}
                  </span>
                  <h3 className="mt-1 text-[28px] font-bold tracking-[-0.03em] text-[#0A0A0A]">
                    {selectedProduct.name}
                  </h3>
                  <p className="tabular-nums mt-2 text-[20px] font-bold text-[#0A0A0A]">
                    {formatEGP(selectedProduct.priceEgp)}
                  </p>
                  <p className="mt-4 text-[14.5px] leading-[1.6] text-[#6B6B6B]">
                    {selectedProduct.description}
                  </p>

                  <div className="mt-5 w-full space-y-2 border-t border-black/[0.06] pt-4 text-[13.5px]">
                    <p className="text-[#6B6B6B]">
                      <strong className="font-semibold text-[#0A0A0A]">Fit:</strong>{' '}
                      {selectedProduct.fit}
                    </p>
                    <p className="text-[#6B6B6B]">
                      <strong className="font-semibold text-[#0A0A0A]">Fabric:</strong>{' '}
                      {selectedProduct.fabric}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onAddToBag(selectedProduct);
                      onClose();
                    }}
                    className="mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0A5CFF] px-6 text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(10,92,255,0.24)] transition-colors hover:bg-[#004CE6]"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>Add to Bag · {formatEGP(selectedProduct.priceEgp)}</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-1 flex-col overflow-hidden">
                {/* Interactive filter bar */}
                <div className="flex gap-2 overflow-x-auto border-b border-black/[0.06] px-6 py-3.5">
                  {CATEGORIES.map((cat) => {
                    const active = category === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setCategory(cat.id)}
                        className={`h-9 shrink-0 rounded-full px-4 text-[13px] font-semibold transition-colors whitespace-nowrap ${
                          active
                            ? 'bg-[#0A0A0A] text-white'
                            : 'bg-[#EEEEEE] text-[#0A0A0A] hover:bg-[#E2E2E4]'
                        }`}
                      >
                        {cat.label}
                      </button>
                    );
                  })}
                </div>

                {/* Product grid */}
                <div className="grid flex-1 grid-cols-2 gap-4 overflow-y-auto p-6 sm:grid-cols-3 sm:gap-5">
                  {visibleProducts.map((product) => (
                    <div key={product.id} className="flex flex-col">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="group aspect-square w-full overflow-hidden rounded-[14px] bg-[#EFEFF1] p-5"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-contain drop-shadow-[0_10px_14px_rgba(10,10,10,0.14)] transition-transform duration-300 group-hover:scale-105"
                        />
                      </button>
                      <div className="mt-2.5 flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <button
                            type="button"
                            onClick={() => onSelectProduct(product)}
                            className="block truncate text-left text-[14.5px] font-semibold text-[#0A0A0A] hover:text-[#0A5CFF]"
                          >
                            {product.name}
                          </button>
                          <span className="tabular-nums text-[13.5px] font-medium text-[#6B6B6B]">
                            {formatEGP(product.priceEgp)}
                          </span>
                        </div>
                        <button
                          type="button"
                          aria-label={`Add ${product.name} to bag`}
                          onClick={() => {
                            onAddToBag(product);
                            onClose();
                          }}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0A5CFF] text-white hover:bg-[#004CE6]"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. Info & Policy Modal (Shipping, Returns, Contact, Terms, Privacy)        */
/* -------------------------------------------------------------------------- */

const INFO_CONTENT: Record<
  InfoModalType,
  { title: string; subtitle: string; body: string[] }
> = {
  shipping: {
    title: 'Egypt-Wide Shipping',
    subtitle: 'Delivered nationwide via QP Express',
    body: [
      'Cairo & Giza orders arrive within 24–48 hours. Alexandria, Delta, Canal, and Upper Egypt governorates arrive within 2–4 business days.',
      'Every CAPITAL cap ships inside a custom double-wall crush-proof box so the crown and curved brim arrive in crisp factory shape.',
      'Standard delivery is LE 65.00 nationwide and automatically free on all orders over LE 1,200.00. Live SMS and WhatsApp tracking is included on every dispatch.',
    ],
  },
  returns: {
    title: 'Return & Exchange',
    subtitle: '14-day hassle-free exchanges across Egypt',
    body: [
      'Need a different color or crown fit? You may exchange or return any unworn cap with original tags and rigid box within 14 days of delivery.',
      'Courier pickup can be scheduled directly through WhatsApp support with zero restocking fees.',
    ],
  },
  contact: {
    title: 'Contact CAPITAL',
    subtitle: 'Cairo Studio & Customer Care',
    body: [
      'WhatsApp & Order Care: +20 100 248 9012 (Daily 10:00 AM – 10:00 PM EET)',
      'Instagram & TikTok: @capitalcaps.eg',
      'Email: care@capitalcaps.eg',
    ],
  },
  terms: {
    title: 'Terms of Service',
    subtitle: 'CAPITAL E-Commerce Egypt',
    body: [
      'All prices are listed in Egyptian Pounds (EGP / LE) inclusive of VAT. Limited edition drops are fulfilled in order sequence while stock lasts.',
      'By placing an order, you agree to inspect your parcel upon delivery when selecting Cash on Delivery.',
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'Your data stays strictly for fulfillment',
    body: [
      'We collect only the name, phone number, and delivery address needed to dispatch your order through QP Express and send live tracking notifications.',
      'We never sell or share customer details with third-party advertisers.',
    ],
  },
};

interface InfoModalProps {
  topic: InfoModalType | null;
  onClose: () => void;
}

export const InfoModal: React.FC<InfoModalProps> = ({ topic, onClose }) => {
  const content = topic ? INFO_CONTENT[topic] : null;

  return (
    <AnimatePresence>
      {topic && content && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-5"
          role="dialog"
          aria-modal="true"
          aria-label={content.title}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/35 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-[480px] rounded-[24px] bg-[#FCFCFC] p-6 shadow-2xl sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-[22px] font-bold tracking-[-0.03em] text-[#0A0A0A]">
                  {content.title}
                </h2>
                <p className="mt-1 text-[13.5px] font-medium text-[#0A5CFF]">
                  {content.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={`Close ${content.title}`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F3F3F5] text-[#0A0A0A] hover:bg-[#E6E6EA]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-3.5 text-[14.5px] leading-[1.65] text-[#6B6B6B]">
              {content.body.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-full bg-[#0A0A0A] text-[14px] font-semibold text-white hover:bg-black/85"
            >
              Got it
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
