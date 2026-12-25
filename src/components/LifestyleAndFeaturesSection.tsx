import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import {
  BadgeDollarSign,
  ChevronsRight,
  Feather,
  UserCheck,
} from 'lucide-react';
import {
  APPROACH_FEATURES,
  BRAND_NAME,
  FeatureItem,
  LIFESTYLE_TILES,
  ProductCategory,
} from '../data/catalog';

gsap.registerPlugin(ScrollTrigger);

interface LifestyleAndFeaturesSectionProps {
  onShopCategory: (category: ProductCategory) => void;
}

function renderFeatureIcon(type: FeatureItem['icon']) {
  switch (type) {
    case 'cotton':
      return <BadgeDollarSign className="h-6 w-6 text-[#0A5CFF]" strokeWidth={1.85} />;
    case 'style':
      return <UserCheck className="h-6 w-6 text-[#0A5CFF]" strokeWidth={1.85} />;
    case 'comfort':
      return <Feather className="h-6 w-6 text-[#0A5CFF]" strokeWidth={1.85} />;
    case 'unique':
      return <ChevronsRight className="h-6 w-6 text-[#0A5CFF]" strokeWidth={2.1} />;
  }
}

export const LifestyleAndFeaturesSection: React.FC<
  LifestyleAndFeaturesSectionProps
> = ({ onShopCategory }) => {
  const tilesWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !tilesWrapperRef.current) return;

    const ctx = gsap.context(() => {
      const images =
        tilesWrapperRef.current?.querySelectorAll<HTMLImageElement>(
          '[data-tile-parallax]'
        );
      images?.forEach((img) => {
        const container = img.closest('[data-tile-card]');
        if (!container) return;
        gsap.fromTo(
          img,
          { yPercent: -7, scale: 1.14 },
          {
            yPercent: 7,
            scale: 1.14,
            ease: 'none',
            scrollTrigger: {
              trigger: container,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }, tilesWrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="collections" className="w-full scroll-mt-24 bg-[#FCFCFC]">
      {/* Four full-width stacked editorial photo tiles, zero gaps, ~55svh each (clean 2x2 grid on large desktop) */}
      <div
        ref={tilesWrapperRef}
        className="grid w-full grid-cols-1 gap-0 lg:grid-cols-2"
      >
        {LIFESTYLE_TILES.map((tile) => (
          <div
            key={tile.id}
            data-tile-card
            className="group relative h-[55svh] min-h-[380px] w-full overflow-hidden bg-[#141416] lg:h-[60svh]"
          >
            <img
              data-tile-parallax
              src={tile.image}
              alt={tile.alt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center transition-transform duration-700 ease-out will-change-transform"
            />
            {/* Measured bottom dark gradient scrim for crisp WCAG AA white text legibility */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent"
            />

            {/* Bottom-left editorial stack: small CAPITAL + large uppercase title + white Shop pill */}
            <div className="absolute bottom-7 left-6 z-10 flex flex-col items-start sm:bottom-9 sm:left-9">
              <span className="text-[12px] font-semibold tracking-[0.06em] text-white/85">
                {BRAND_NAME}
              </span>
              <h3 className="mt-0.5 text-[34px] font-bold uppercase leading-[1.02] tracking-[-0.02em] text-white sm:text-[42px]">
                {tile.title}
              </h3>
              <button
                type="button"
                onClick={() => onShopCategory(tile.category)}
                className="mt-4 inline-flex h-10 items-center justify-center rounded-full bg-white px-6 text-[13.5px] font-semibold text-[#0A0A0A] shadow-sm transition-all duration-200 hover:bg-[#F1F1F3] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap"
              >
                Shop
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Our Approach: Comfort & Looks + Floating Black Cap + 4 #F7F7F7 Feature Cards */}
      <div
        id="approach"
        className="mx-auto max-w-[960px] scroll-mt-24 px-5 pb-20 pt-20 sm:px-8 sm:pb-28 sm:pt-28"
      >
        <div className="flex flex-col items-center text-center">
          <span className="text-[14px] font-medium text-[#6B6B6B]">
            Our approach
          </span>
          <h2 className="mt-1.5 text-[34px] font-bold leading-[1.08] tracking-[-0.035em] text-[#0A0A0A] sm:text-[46px]">
            Comfort &amp; Looks
          </h2>

          {/* Floating Black Cap with soft blurred shadow */}
          <div className="my-10 flex flex-col items-center sm:my-14">
            <img
              src="/assets/cap-black.png"
              alt="Matte black CAPITAL cotton baseball cap floating"
              referrerPolicy="no-referrer"
              className="animate-cap-float h-auto w-[250px] object-contain drop-shadow-[0_22px_24px_rgba(10,10,10,0.2)] sm:w-[320px]"
            />
            <div
              aria-hidden="true"
              className="mt-2 h-6 w-[190px] rounded-full bg-black/15 blur-xl sm:w-[240px]"
            />
          </div>
        </div>

        {/* Stacked #F7F7F7 cards (radius 20px) on mobile, clean 2x2 grid on md+ */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
          {APPROACH_FEATURES.map((feat, idx) => (
            <motion.div
              key={feat.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col items-start rounded-[20px] bg-[#F7F7F7] p-6 sm:p-7"
            >
              <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0A5CFF]/[0.07]">
                {renderFeatureIcon(feat.icon)}
              </div>
              <h3 className="text-[17px] font-bold tracking-[-0.02em] text-[#0A0A0A]">
                {feat.title}
              </h3>
              <p className="mt-1 text-[14.5px] leading-relaxed text-[#6B6B6B]">
                {feat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
