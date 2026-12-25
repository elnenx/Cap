/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { CapProduct, PRODUCTS, ProductCategory } from './data/catalog';
import {
  CartItem,
  addCartItem,
  calculateCartSummary,
  removeCartItem,
  updateCartQuantity,
} from './utils/storeLogic';
import { FloatingHeader } from './components/FloatingHeader';
import { HeroSection } from './components/HeroSection';
import { LegendsAndShippingSection } from './components/LegendsAndShippingSection';
import { OriginalBrandsSection } from './components/OriginalBrandsSection';
import { BestSellersSection } from './components/BestSellersSection';
import { LifestyleAndFeaturesSection } from './components/LifestyleAndFeaturesSection';
import {
  FaqAndFooterSection,
  InfoModalType,
} from './components/FaqAndFooterSection';
import {
  CartDrawer,
  CatalogSheet,
  InfoModal,
  MenuDrawer,
} from './components/StoreDrawers';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [catalogCategory, setCatalogCategory] =
    useState<ProductCategory>('all');
  const [selectedProduct, setSelectedProduct] = useState<CapProduct | null>(
    null
  );
  const [infoTopic, setInfoTopic] = useState<InfoModalType | null>(null);

  // Initialize Lenis smooth scroll synced to GSAP ScrollTrigger (respecting prefers-reduced-motion)
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = useCallback((targetId: string) => {
    const el = document.getElementById(targetId);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -72 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleAddToCart = useCallback((product: CapProduct, openDrawer = true) => {
    setCartItems((prev) => addCartItem(prev, product, 1));
    if (openDrawer) {
      setCartOpen(true);
    }
  }, []);

  const handleBuyHeroTheme = useCallback(
    (productId: string) => {
      const cap = PRODUCTS.find((p) => p.id === productId) ?? PRODUCTS[5];
      handleAddToCart(cap, true);
    },
    [handleAddToCart]
  );

  const handleOpenCatalog = useCallback((category: ProductCategory = 'all') => {
    setSelectedProduct(null);
    setCatalogCategory(category);
    setCatalogOpen(true);
  }, []);

  const handleSelectProduct = useCallback((product: CapProduct) => {
    setSelectedProduct(product);
    setCatalogOpen(true);
  }, []);

  const cartSummary = calculateCartSummary(cartItems);

  return (
    <div className="min-h-screen w-full bg-[#FCFCFC] text-[#0A0A0A]">
      <FloatingHeader
        cartCount={cartSummary.itemCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenMenu={() => setMenuOpen(true)}
        onNavigate={handleNavigate}
      />

      <main>
        <HeroSection onBuyThemeCap={handleBuyHeroTheme} />

        <LegendsAndShippingSection
          onShopLegends={() => handleOpenCatalog('legends')}
          onReadShipping={() => setInfoTopic('shipping')}
          onSelectProduct={handleSelectProduct}
        />

        <OriginalBrandsSection onSelectProduct={handleSelectProduct} />

        <BestSellersSection
          onViewAll={() => handleOpenCatalog('all')}
          onSelectProduct={handleSelectProduct}
          onQuickAdd={(product) => handleAddToCart(product, true)}
        />

        <LifestyleAndFeaturesSection
          onShopCategory={(category) => handleOpenCatalog(category)}
        />

        <FaqAndFooterSection
          onNavigate={handleNavigate}
          onOpenCatalog={() => handleOpenCatalog('all')}
          onOpenInfo={(topic) => setInfoTopic(topic)}
        />
      </main>

      <MenuDrawer
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onNavigate={handleNavigate}
        onOpenCatalog={handleOpenCatalog}
        onOpenInfo={(topic) => setInfoTopic(topic)}
      />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={(productId, delta) =>
          setCartItems((prev) => updateCartQuantity(prev, productId, delta))
        }
        onRemoveItem={(productId) =>
          setCartItems((prev) => removeCartItem(prev, productId))
        }
        onClearCart={() => setCartItems([])}
        onBrowseCatalog={() => handleOpenCatalog('all')}
      />

      <CatalogSheet
        open={catalogOpen}
        initialCategory={catalogCategory}
        selectedProduct={selectedProduct}
        onClose={() => setCatalogOpen(false)}
        onSelectProduct={setSelectedProduct}
        onAddToBag={(product) => handleAddToCart(product, true)}
      />

      <InfoModal topic={infoTopic} onClose={() => setInfoTopic(null)} />
    </div>
  );
}
