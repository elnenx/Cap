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
    { label: 'الرئيسية', action: () => onNavigate('hero') },
    { label: 'للأساطير فقط', action: () => onNavigate('legends') },
    { label: 'شحن لكل محافظات مصر', action: () => onNavigate('shipping') },
    { label: 'براندات أصلية', action: () => onNavigate('originals') },
    { label: 'الأكثر مبيعاً', action: () => onNavigate('bestsellers') },
    { label: 'التشكيلات', action: () => onNavigate('collections') },
    { label: 'أسلوبنا', action: () => onNavigate('approach') },
    { label: 'الأسئلة الشائعة', action: () => onNavigate('faq') },
  ];

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="قائمة التنقل"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/30 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-[360px] flex-col justify-between bg-[#FCFCFC] p-6 shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between border-b border-black/[0.06] pb-4">
                <span className="font-display text-[22px] text-[#0A0A0A]">
                  {BRAND_NAME}
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="إغلاق القائمة"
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
                    className="rounded-xl px-3 py-3 text-right text-[17.5px] font-bold text-[#0A0A0A] transition-colors hover:bg-[#F3F3F5]"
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
                className="inline-flex h-12 w-full items-center justify-center rounded-full bg-[#0A5CFF] px-6 text-[15px] font-bold text-white transition-colors hover:bg-[#004CE6]"
              >
                تصفح كل الكابات
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenInfo('shipping');
                }}
                className="inline-flex h-11 w-full items-center justify-center rounded-full bg-[#EEEEEE] px-6 text-[14px] font-bold text-[#0A0A0A] transition-colors hover:bg-[#E2E2E4]"
              >
                تفاصيل الشحن لمحافظات مصر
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
    governorate: 'القاهرة',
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
          aria-label="سلة التسوق"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/35 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-[420px] flex-col bg-[#FCFCFC] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-black/[0.06] px-6 py-4">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-[#0A0A0A]" />
                <h2 className="text-[17.5px] font-bold text-[#0A0A0A]">
                  {step === 'bag'
                    ? `سلة التسوق (${summary.itemCount})`
                    : step === 'checkout'
                    ? 'إتمام الطلب'
                    : 'تم تأكيد الطلب'}
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="إغلاق سلة التسوق"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F3F3F5] text-[#0A0A0A] hover:bg-[#E6E6EA]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Free shipping progress banner */}
            {step === 'bag' && items.length > 0 && (
              <div className="border-b border-black/[0.06] bg-[#F7F7F7] px-6 py-3">
                <div className="flex items-center justify-between text-[13px] font-semibold text-[#0A0A0A]">
                  <span className="inline-flex items-center gap-1.5">
                    <Truck className="h-4 w-4 text-[#0A5CFF]" />
                    {summary.qualifiesForFreeShipping
                      ? 'حصلت على شحن مجاني مع QP Express!'
                      : `أضف ${formatEGP(summary.amountToFreeShippingEgp)} للحصول على شحن مجاني`}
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
                  <h3 className="mt-4 text-[24px] font-extrabold text-[#0A0A0A]">
                    تم تأكيد طلبك {orderRef}
                  </h3>
                  <p className="mt-2 max-w-[310px] text-[15px] leading-relaxed text-[#6B6B6B]">
                    شكراً لك يا {form.fullName}. جاري تجهيز كاباتك في كرتونة محكمة للشحن السريع مع QP Express إلى {form.governorate}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setStep('bag');
                      onClose();
                    }}
                    className="mt-7 inline-flex h-12 items-center justify-center rounded-full bg-[#0A0A0A] px-7 text-[14.5px] font-bold text-white hover:bg-black/85"
                  >
                    متابعة التسوق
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
                      className="block text-[13.5px] font-bold text-[#0A0A0A]"
                    >
                      الاسم بالكامل
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, fullName: e.target.value }))
                      }
                      placeholder="مثال: كريم منصور"
                      className="mt-1.5 h-11 w-full rounded-xl border border-black/10 bg-white px-3.5 text-[14.5px] text-[#0A0A0A] focus:border-[#0A5CFF] focus:outline-none"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-[12.5px] text-red-600">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-phone"
                      className="block text-[13.5px] font-bold text-[#0A0A0A]"
                    >
                      رقم الموبايل المصري
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      dir="ltr"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      placeholder="01012345678"
                      className="mt-1.5 h-11 w-full rounded-xl border border-black/10 bg-white px-3.5 text-right text-[14.5px] text-[#0A0A0A] focus:border-[#0A5CFF] focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-[12.5px] text-red-600">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-gov"
                      className="block text-[13.5px] font-bold text-[#0A0A0A]"
                    >
                      المحافظة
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
                      className="mt-1.5 h-11 w-full rounded-xl border border-black/10 bg-white px-3.5 text-[14.5px] text-[#0A0A0A] focus:border-[#0A5CFF] focus:outline-none"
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
                      className="block text-[13.5px] font-bold text-[#0A0A0A]"
                    >
                      عنوان التوصيل بالتفصيل
                    </label>
                    <textarea
                      id="checkout-address"
                      rows={2}
                      value={form.address}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, address: e.target.value }))
                      }
                      placeholder="الشارع، رقم العمارة، الدور، الشقة"
                      className="mt-1.5 w-full rounded-xl border border-black/10 bg-white p-3.5 text-[14.5px] text-[#0A0A0A] focus:border-[#0A5CFF] focus:outline-none"
                    />
                    {errors.address && (
                      <p className="mt-1 text-[12.5px] text-red-600">{errors.address}</p>
                    )}
                  </div>

                  <div>
                    <span className="block text-[13.5px] font-bold text-[#0A0A0A]">
                      طريقة الدفع
                    </span>
                    <div className="mt-1.5 grid grid-cols-3 gap-2">
                      {[
                        { id: 'cod', label: 'عند الاستلام' },
                        { id: 'card', label: 'بطاقة بنكية' },
                        { id: 'instapay', label: 'إنستاباي' },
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
                          className={`h-10 rounded-xl border text-[13px] font-bold transition-colors ${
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
                    سلة التسوق فارغة
                  </h3>
                  <p className="mt-1.5 max-w-[260px] text-[14.5px] text-[#6B6B6B]">
                    اكتشف تشكيلتنا من الكابات محدودة الإصدار المصممة لراحة كل يوم.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onBrowseCatalog();
                    }}
                    className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-[#0A5CFF] px-6 text-[14px] font-bold text-white hover:bg-[#004CE6]"
                  >
                    تسوّق الأكثر مبيعاً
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
                        <h4 className="truncate text-[15.5px] font-bold text-[#0A0A0A]">
                          {product.name}
                        </h4>
                        <p className="text-[13px] text-[#6B6B6B]">
                          {product.colorName}
                        </p>
                        <p className="tabular-nums mt-1 text-[14.5px] font-bold text-[#0A0A0A]">
                          {formatEGP(product.priceEgp * quantity)}
                        </p>

                        <div className="mt-2.5 flex items-center justify-between">
                          <div className="inline-flex items-center gap-2 rounded-full bg-white px-2 py-1 shadow-xs">
                            <button
                              type="button"
                              aria-label={`تقليل كمية ${product.name}`}
                              onClick={() => onUpdateQty(product.id, -1)}
                              className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[#0A0A0A] hover:bg-[#F2F2F4]"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="tabular-nums min-w-[18px] text-center text-[13.5px] font-bold">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              aria-label={`زيادة كمية ${product.name}`}
                              onClick={() => onUpdateQty(product.id, 1)}
                              className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[#0A0A0A] hover:bg-[#F2F2F4]"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <button
                            type="button"
                            aria-label={`حذف ${product.name} من السلة`}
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
                <div className="space-y-1.5 text-[14.5px]">
                  <div className="flex justify-between text-[#6B6B6B]">
                    <span>المجموع الفرعي</span>
                    <span className="tabular-nums font-semibold text-[#0A0A0A]">
                      {formatEGP(summary.subtotalEgp)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#6B6B6B]">
                    <span>شحن QP Express</span>
                    <span className="tabular-nums font-semibold text-[#0A0A0A]">
                      {summary.shippingEgp === 0
                        ? 'مجاني'
                        : formatEGP(summary.shippingEgp)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 text-[16.5px] font-extrabold text-[#0A0A0A]">
                    <span>الإجمالي</span>
                    <span className="tabular-nums">
                      {formatEGP(summary.totalEgp)}
                    </span>
                  </div>
                </div>

                {step === 'bag' ? (
                  <button
                    type="button"
                    onClick={() => setStep('checkout')}
                    className="mt-4 inline-flex h-12 w-full items-center justify-center rounded-full bg-[#0A5CFF] px-6 text-[15px] font-bold text-white shadow-[0_8px_20px_rgba(10,92,255,0.24)] transition-colors hover:bg-[#004CE6]"
                  >
                    إتمام الطلب
                  </button>
                ) : (
                  <div className="mt-4 flex gap-2.5">
                    <button
                      type="button"
                      onClick={() => setStep('bag')}
                      className="inline-flex h-12 items-center justify-center rounded-full bg-[#EEEEEE] px-5 text-[14px] font-bold text-[#0A0A0A] hover:bg-[#E2E2E4]"
                    >
                      رجوع
                    </button>
                    <button
                      type="submit"
                      form="capital-checkout-form"
                      className="inline-flex h-12 flex-1 items-center justify-center rounded-full bg-[#0A5CFF] px-6 text-[15px] font-bold text-white transition-colors hover:bg-[#004CE6]"
                    >
                      تأكيد الطلب · {formatEGP(summary.totalEgp)}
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
  { id: 'all', label: 'الكل' },
  { id: 'legends', label: 'الأساطير' },
  { id: 'originals', label: 'الأصلي' },
  { id: 'cotton', label: 'قطن' },
  { id: 'polo', label: 'بولو' },
  { id: 'stock', label: 'ستوك' },
  { id: 'cutting', label: 'قصّات' },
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
          aria-label={selectedProduct ? selectedProduct.name : 'تشكيلة كابيتال'}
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
                    className="rounded-full bg-[#EEEEEE] px-3.5 py-1.5 text-[13px] font-bold text-[#0A0A0A] hover:bg-[#E2E2E4]"
                  >
                    كل الكابات
                  </button>
                )}
                <h2 className="text-[18px] font-extrabold text-[#0A0A0A]">
                  {selectedProduct ? selectedProduct.name : 'تشكيلة كابيتال'}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="إغلاق الكتالوج"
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
                  <span className="text-[13px] font-bold text-[#6B6B6B]">
                    {selectedProduct.colorName}
                  </span>
                  <h3 className="mt-1 text-[28px] font-extrabold text-[#0A0A0A]">
                    {selectedProduct.name}
                  </h3>
                  <p className="tabular-nums mt-2 text-[21px] font-extrabold text-[#0A0A0A]">
                    {formatEGP(selectedProduct.priceEgp)}
                  </p>
                  <p className="mt-4 text-[15px] leading-[1.7] text-[#6B6B6B]">
                    {selectedProduct.description}
                  </p>

                  <div className="mt-5 w-full space-y-2 border-t border-black/[0.06] pt-4 text-[14px]">
                    <p className="text-[#6B6B6B]">
                      <strong className="font-bold text-[#0A0A0A]">المقاس:</strong>{' '}
                      {selectedProduct.fit}
                    </p>
                    <p className="text-[#6B6B6B]">
                      <strong className="font-bold text-[#0A0A0A]">الخامة:</strong>{' '}
                      {selectedProduct.fabric}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onAddToBag(selectedProduct);
                      onClose();
                    }}
                    className="mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0A5CFF] px-6 text-[15px] font-bold text-white shadow-[0_8px_20px_rgba(10,92,255,0.24)] transition-colors hover:bg-[#004CE6]"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>أضف للسلة · {formatEGP(selectedProduct.priceEgp)}</span>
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
                        className={`h-9 shrink-0 rounded-full px-4 text-[13.5px] font-bold transition-colors whitespace-nowrap ${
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
                            className="block truncate text-right text-[15px] font-bold text-[#0A0A0A] hover:text-[#0A5CFF]"
                          >
                            {product.name}
                          </button>
                          <span className="tabular-nums text-[14px] font-semibold text-[#6B6B6B]">
                            {formatEGP(product.priceEgp)}
                          </span>
                        </div>
                        <button
                          type="button"
                          aria-label={`إضافة ${product.name} للسلة`}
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
/* 4. Info & Policy Modal                                                     */
/* -------------------------------------------------------------------------- */

const INFO_CONTENT: Record<
  InfoModalType,
  { title: string; subtitle: string; body: string[] }
> = {
  shipping: {
    title: 'شحن لكل محافظات مصر',
    subtitle: 'توصيل سريع وآمن عبر QP Express',
    body: [
      'طلبات القاهرة والجيزة تصل خلال 24 إلى 48 ساعة، وباقي المحافظات خلال 2 إلى 4 أيام عمل.',
      'كل كاب من كابيتال يُشحن داخل كرتونة مقوّاة مخصصة تحافظ على شكل التاج والحافة المنحنية أثناء النقل.',
      'سعر الشحن الموحد 65.00 ج.م، ويصبح الشحن مجانياً تلقائياً للطلبات فوق 1,200.00 ج.م مع رسالة تتبع مباشرة.',
    ],
  },
  returns: {
    title: 'الاستبدال والاسترجاع',
    subtitle: 'استبدال سهل خلال 14 يوم في كل المحافظات',
    body: [
      'تقدر تستبدل أو تسترجع أي كاب خلال 14 يوم من الاستلام طالما كان بحالته الأصلية ولم يُستخدم مع الكرتونة الأصلية.',
      'لترتيب المندوب تواصل معنا مباشرة عبر واتساب بدون أي رسوم إضافية على التجهيز.',
    ],
  },
  contact: {
    title: 'تواصل مع كابيتال',
    subtitle: 'استوديو القاهرة وخدمة العملاء',
    body: [
      'واتساب وخدمة الطلبات: 201002489012+ (يومياً من 10 صباحاً حتى 10 مساءً)',
      'إنستجرام وتيك توك: @capitalcaps.eg',
      'البريد الإلكتروني: care@capitalcaps.eg',
    ],
  },
  terms: {
    title: 'الشروط والأحكام',
    subtitle: 'متجر كابيتال مصر',
    body: [
      'جميع الأسعار بالجنيه المصري وشاملة الضريبة. الإصدارات المحدودة تُجهز حسب أولوية تأكيد الطلب حتى نفاد الكمية.',
      'يحق للعميل معاينة الشحنة عند الاستلام قبل الدفع.',
    ],
  },
  privacy: {
    title: 'سياسة الخصوصية',
    subtitle: 'بياناتك محفوظة لتوصيل طلبك فقط',
    body: [
      'نستخدم بيانات الاسم والهاتف والعنوان فقط لشحن طلبك عبر QP Express وإرسال تحديثات التتبع.',
      'لا نشارك بيانات عملائنا مع أي جهات إعلانية خارجية.',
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
                <h2 className="text-[22px] font-extrabold text-[#0A0A0A]">
                  {content.title}
                </h2>
                <p className="mt-1 text-[14px] font-semibold text-[#0A5CFF]">
                  {content.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={`إغلاق ${content.title}`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F3F3F5] text-[#0A0A0A] hover:bg-[#E6E6EA]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-3.5 text-[15px] leading-[1.7] text-[#6B6B6B]">
              {content.body.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-full bg-[#0A0A0A] text-[14.5px] font-bold text-white hover:bg-black/85"
            >
              فهمت
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
