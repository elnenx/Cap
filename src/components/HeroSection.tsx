import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShoppingBag } from 'lucide-react';
import { BRAND_NAME, HERO_THEMES, HeroTheme } from '../data/catalog';
import { getNextThemeIndex } from '../utils/storeLogic';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onBuyThemeCap: (productId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onBuyThemeCap }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [userInteracted, setUserInteracted] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const bgParallaxRef = useRef<HTMLDivElement>(null);
  const capParallaxRef = useRef<HTMLDivElement>(null);
  const cloudFrontRef = useRef<HTMLDivElement>(null);
  const cloudBackRef = useRef<HTMLDivElement>(null);
  const pedestalRef = useRef<HTMLDivElement>(null);

  const activeTheme: HeroTheme = HERO_THEMES[activeIndex];

  // Auto-rotate themes every 2.5s until the user interacts (respecting reduced motion)
  useEffect(() => {
    if (userInteracted) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => getNextThemeIndex(prev, HERO_THEMES.length));
    }, 2500);

    return () => window.clearInterval(timer);
  }, [userInteracted]);

  // Subtle multi-layer scroll exit parallax (clouds > cap > title/bg)
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      if (bgParallaxRef.current) {
        tl.to(bgParallaxRef.current, { yPercent: -8, ease: 'none' }, 0);
      }
      if (capParallaxRef.current) {
        tl.to(capParallaxRef.current, { yPercent: -22, ease: 'none' }, 0);
      }
      if (pedestalRef.current) {
        tl.to(pedestalRef.current, { yPercent: -14, ease: 'none' }, 0);
      }
      if (cloudBackRef.current) {
        tl.to(cloudBackRef.current, { yPercent: -28, ease: 'none' }, 0);
      }
      if (cloudFrontRef.current) {
        tl.to(cloudFrontRef.current, { yPercent: -40, ease: 'none' }, 0);
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSelectTheme = (index: number) => {
    setUserInteracted(true);
    setActiveIndex(index);
  };

  const handleBuyClick = () => {
    setUserInteracted(true);
    onBuyThemeCap(activeTheme.productId);
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      data-testid="hero-section"
      data-theme={activeTheme.id}
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-between overflow-x-clip pb-28 pt-[92px] sm:pt-[108px]"
    >
      {/* Cross-fading full-bleed background gradients (compositor-only 500ms opacity transition) */}
      <div className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
        {HERO_THEMES.map((theme, idx) => (
          <div
            key={theme.id}
            aria-hidden="true"
            className="absolute inset-0 transition-opacity duration-500 ease-in-out"
            style={{
              opacity: idx === activeIndex ? 1 : 0,
              background: `linear-gradient(180deg, ${theme.gradientFrom} 0%, ${theme.gradientTo} 46%, ${theme.gradientTo} 84%, #FCFCFC 100%)`,
            }}
          />
        ))}
      </div>

      {/* Main centered editorial hero composition */}
      <div className="relative z-10 flex w-full max-w-[1120px] flex-1 flex-col items-center justify-start px-4 text-center">
        {/* 1. Badge pill: 1px theme-tinted border + inner filled chip "New" + "Limited edition caps" */}
        <div
          ref={bgParallaxRef}
          className="flex flex-col items-center will-change-transform"
        >
          <div
            className="inline-flex items-center gap-2 rounded-full bg-white/75 py-1 pl-1 pr-3.5 backdrop-blur-sm transition-colors duration-500 ease-in-out"
            style={{ border: `1px solid ${activeTheme.badgeBorder}` }}
          >
            <span
              className="rounded-full px-2.5 py-0.5 text-[12px] font-semibold leading-snug transition-colors duration-500 ease-in-out"
              style={{
                backgroundColor: activeTheme.badgeChipBg,
                color: activeTheme.badgeChipText,
              }}
            >
              New
            </span>
            <span
              className="text-[12.5px] font-medium tracking-[-0.01em] transition-colors duration-500 ease-in-out"
              style={{ color: activeTheme.badgeText }}
            >
              Limited edition caps
            </span>
          </div>

          {/* 2. Giant word CAPITAL in heavy condensed rounded display font */}
          <h1
            className="font-display mt-3 select-none text-[21.5vw] leading-[0.88] tracking-[-0.015em] transition-colors duration-500 ease-in-out sm:text-[15.5vw] md:text-[138px] lg:text-[176px]"
            style={{ color: activeTheme.titleColor }}
          >
            {BRAND_NAME}
          </h1>
        </div>

        {/* 3. Large floating cap (all 3 stacked in exact same position for seamless cross-fade) */}
        <div
          ref={capParallaxRef}
          className="relative z-20 -mt-1 flex w-full items-center justify-center sm:-mt-3 md:-mt-5 will-change-transform"
        >
          <div className="animate-cap-float relative h-[230px] w-[260px] sm:h-[290px] sm:w-[330px] md:h-[330px] md:w-[370px]">
            {HERO_THEMES.map((theme, idx) => (
              <img
                key={theme.id}
                src={theme.image}
                alt={`${BRAND_NAME} ${theme.label} limited edition baseball cap`}
                referrerPolicy="no-referrer"
                className="pointer-events-none absolute inset-0 h-full w-full object-contain drop-shadow-[0_24px_26px_rgba(10,10,10,0.18)] transition-opacity duration-500 ease-in-out"
                style={{
                  opacity: idx === activeIndex ? 1 : 0,
                }}
              />
            ))}
          </div>
        </div>

        {/* 4. Translucent frosted isometric cube pedestal buried in layered drifting clouds */}
        <div className="relative -mt-6 flex w-full flex-col items-center sm:-mt-8 md:-mt-10">
          {/* Back drifting cloud layer */}
          <div
            ref={cloudBackRef}
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 left-1/2 z-10 w-[140vw] max-w-[1640px] -translate-x-1/2 opacity-90 will-change-transform"
          >
            <img
              src="/assets/clouds-2.png"
              alt=""
              referrerPolicy="no-referrer"
              className="animate-cloud-left h-[220px] w-full object-cover sm:h-[260px]"
            />
          </div>

          {/* Frosted isometric cube pedestal + vertical tinted fading columns */}
          <div
            ref={pedestalRef}
            className="relative z-10 flex flex-col items-center will-change-transform"
          >
            <div className="relative h-[230px] w-[290px] sm:h-[270px] sm:w-[350px] md:h-[295px] md:w-[390px]">
              <img
                src="/assets/cube.png"
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="pointer-events-none h-full w-full object-contain drop-shadow-[0_18px_36px_rgba(10,10,10,0.06)]"
              />
            </div>

            {/* Long soft vertical theme-tinted columns extending seamlessly into #FCFCFC */}
            <div
              aria-hidden="true"
              className="pointer-events-none -mt-[118px] grid h-[240px] w-[224px] grid-cols-2 sm:-mt-[138px] sm:h-[270px] sm:w-[270px] md:-mt-[150px] md:w-[300px]"
            >
              <div
                className="h-full transition-colors duration-500 ease-in-out"
                style={{
                  background: `linear-gradient(180deg, ${activeTheme.columnTintB} 0%, rgba(252,252,252,0) 92%)`,
                }}
              />
              <div
                className="h-full transition-colors duration-500 ease-in-out"
                style={{
                  background: `linear-gradient(180deg, ${activeTheme.columnTintA} 0%, rgba(252,252,252,0) 92%)`,
                }}
              />
            </div>
          </div>

          {/* Front drifting cloud layer overlapping pedestal base */}
          <div
            ref={cloudFrontRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-14 left-1/2 z-20 w-[145vw] max-w-[1720px] -translate-x-1/2 will-change-transform"
          >
            <img
              src="/assets/clouds-1.png"
              alt=""
              referrerPolicy="no-referrer"
              className="animate-cloud-right h-[220px] w-full object-cover opacity-95 sm:h-[260px]"
            />
          </div>

          {/* 5. Bottom interactive row: theme color switcher pill + "Buy now" pill */}
          <div className="relative z-30 -mt-52 flex items-center justify-center gap-3 sm:-mt-56">
            <div
              role="group"
              aria-label="Choose cap color theme"
              className="inline-flex h-[46px] items-center gap-2.5 rounded-full bg-black/[0.22] px-4 backdrop-blur-md shadow-[0_8px_24px_rgba(10,10,10,0.08)]"
            >
              {HERO_THEMES.map((theme, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    aria-label={`${theme.label} cap theme`}
                    aria-pressed={isActive}
                    onClick={() => handleSelectTheme(idx)}
                    className={`relative h-[22px] w-[22px] rounded-full transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5CFF] ${
                      isActive
                        ? 'scale-105 ring-[2.5px] ring-white shadow-sm'
                        : 'opacity-85 hover:scale-105 hover:opacity-100'
                    }`}
                    style={{ backgroundColor: theme.dotColor }}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleBuyClick}
              className="inline-flex h-[46px] items-center gap-2 rounded-full bg-black/[0.26] px-5 text-[14px] font-semibold tracking-[-0.01em] text-white backdrop-blur-md shadow-[0_8px_24px_rgba(10,10,10,0.08)] transition-all duration-200 hover:bg-black/[0.38] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5CFF] whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="h-[16px] w-[16px]" strokeWidth={2} />
              <span>Buy now</span>
            </button>
          </div>
        </div>
      </div>

      {/* Soft seamless bottom fade into #FCFCFC canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-b from-transparent to-[#FCFCFC]"
      />
    </section>
  );
};
