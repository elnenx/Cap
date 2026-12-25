import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShoppingBag } from 'lucide-react';
import { BRAND_NAME, HERO_THEMES, HeroTheme } from '../data/catalog';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onBuyThemeCap: (productId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onBuyThemeCap }) => {
  // Always starts on Black (index 0); switches ONLY when user clicks the color dots
  const [activeIndex, setActiveIndex] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const titleParallaxRef = useRef<HTMLDivElement>(null);
  const capParallaxRef = useRef<HTMLDivElement>(null);
  const cloudFrontRef = useRef<HTMLDivElement>(null);
  const cloudBackRef = useRef<HTMLDivElement>(null);
  const pedestalRef = useRef<HTMLDivElement>(null);

  const activeTheme: HeroTheme = HERO_THEMES[activeIndex];

  // Hero scroll animation: clouds animate & roll upward while the cap rises slowly over the main title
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
          scrub: 1.25,
        },
      });

      // Main title subtly sinks and softens as the cap glides smoothly over it
      if (titleParallaxRef.current) {
        tl.to(
          titleParallaxRef.current,
          { y: 54, scale: 0.95, opacity: 0.4, ease: 'none' },
          0
        );
      }

      // Cap rises slowly upward over the main heading
      if (capParallaxRef.current) {
        tl.to(
          capParallaxRef.current,
          { y: -175, scale: 1.07, rotate: -3, ease: 'none' },
          0
        );
      }

      // Frosted isometric pedestal rises gently with its long fading columns
      if (pedestalRef.current) {
        tl.to(pedestalRef.current, { y: -72, ease: 'none' }, 0);
      }

      // Layered cumulus clouds roll and billow rapidly upward & outward on scroll
      if (cloudBackRef.current) {
        tl.to(
          cloudBackRef.current,
          { yPercent: -52, xPercent: -7, scale: 1.1, ease: 'none' },
          0
        );
      }
      if (cloudFrontRef.current) {
        tl.to(
          cloudFrontRef.current,
          { yPercent: -78, xPercent: 7, scale: 1.16, ease: 'none' },
          0
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      data-testid="hero-section"
      data-theme={activeTheme.id}
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-between overflow-x-clip pb-28 pt-[90px] sm:pt-[106px]"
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
              background: `linear-gradient(180deg, ${theme.gradientFrom} 0%, ${theme.gradientTo} 46%, ${theme.gradientTo} 86%, #FCFCFC 100%)`,
            }}
          />
        ))}
      </div>

      {/* Main centered editorial hero composition */}
      <div className="relative z-10 flex w-full max-w-[1120px] flex-1 flex-col items-center justify-start px-4 text-center">
        {/* 1. Badge + Giant Arabic Display Title */}
        <div
          ref={titleParallaxRef}
          className="relative z-10 flex flex-col items-center will-change-transform"
        >
          <div
            className="inline-flex items-center gap-2 rounded-full bg-white/75 py-1 pl-3.5 pr-1 backdrop-blur-sm transition-colors duration-500 ease-in-out"
            style={{ border: `1px solid ${activeTheme.badgeBorder}` }}
          >
            <span
              className="rounded-full px-2.5 py-0.5 text-[12px] font-bold leading-snug transition-colors duration-500 ease-in-out"
              style={{
                backgroundColor: activeTheme.badgeChipBg,
                color: activeTheme.badgeChipText,
              }}
            >
              جديد
            </span>
            <span
              className="text-[13px] font-semibold transition-colors duration-500 ease-in-out"
              style={{ color: activeTheme.badgeText }}
            >
              كابات إصدار محدود
            </span>
          </div>

          <h1
            className="font-display mt-3 select-none text-[24vw] leading-[0.9] transition-colors duration-500 ease-in-out sm:text-[17vw] md:text-[148px] lg:text-[182px]"
            style={{ color: activeTheme.titleColor }}
          >
            {BRAND_NAME}
          </h1>
        </div>

        {/* 2. Floating Cap (strictly positioned above title layer so it glides smoothly over the title on scroll) */}
        <div
          ref={capParallaxRef}
          className="relative z-30 -mt-3 flex w-full items-center justify-center sm:-mt-5 md:-mt-7 will-change-transform"
        >
          <div className="animate-cap-float relative h-[225px] w-[265px] sm:h-[285px] sm:w-[335px] md:h-[325px] md:w-[375px]">
            {HERO_THEMES.map((theme, idx) => (
              <img
                key={theme.id}
                src={theme.image}
                alt={`كاب ${BRAND_NAME} ${theme.label} إصدار محدود`}
                referrerPolicy="no-referrer"
                className="pointer-events-none absolute inset-0 h-full w-full object-contain drop-shadow-[0_24px_24px_rgba(10,10,10,0.2)] transition-opacity duration-500 ease-in-out"
                style={{
                  opacity: idx === activeIndex ? 1 : 0,
                }}
              />
            ))}
          </div>
        </div>

        {/* 3. Sculptural Frosted Isometric Cube Pedestal + Seamless Vertical Columns + Layered Clouds */}
        <div className="relative -mt-8 flex w-full flex-col items-center sm:-mt-10 md:-mt-12">
          {/* Back drifting cumulus cloud bank */}
          <div
            ref={cloudBackRef}
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 left-1/2 z-10 w-[142vw] max-w-[1660px] -translate-x-1/2 opacity-90 will-change-transform"
          >
            <img
              src="/assets/clouds-2.png"
              alt=""
              referrerPolicy="no-referrer"
              className="animate-cloud-left h-[225px] w-full object-cover sm:h-[270px]"
            />
          </div>

          {/* Precision-aligned Isometric Frosted Glass Cube Pedestal extending smoothly into soft columns */}
          <div
            ref={pedestalRef}
            className="relative z-20 flex flex-col items-center will-change-transform"
          >
            <div className="relative w-[300px] sm:w-[370px] md:w-[420px]">
              <svg
                viewBox="0 0 600 660"
                className="h-auto w-full overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id={`cubeTop-${activeTheme.id}`}
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor={activeTheme.cubeTopStart} />
                    <stop offset="100%" stopColor={activeTheme.cubeTopEnd} />
                  </linearGradient>

                  <linearGradient
                    id={`cubeLeft-${activeTheme.id}`}
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor={activeTheme.cubeLeftStart} />
                    <stop offset="46%" stopColor={activeTheme.cubeLeftMid} />
                    <stop offset="94%" stopColor="#FCFCFC" stopOpacity="0" />
                  </linearGradient>

                  <linearGradient
                    id={`cubeRight-${activeTheme.id}`}
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor={activeTheme.cubeRightStart} />
                    <stop offset="46%" stopColor={activeTheme.cubeRightMid} />
                    <stop offset="94%" stopColor="#FCFCFC" stopOpacity="0" />
                  </linearGradient>

                  <linearGradient
                    id="cubeEdgeHighlight"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
                    <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.98" />
                    <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.45" />
                  </linearGradient>

                  <filter
                    id="capContactShadow"
                    x="-25%"
                    y="-40%"
                    width="150%"
                    height="180%"
                  >
                    <feGaussianBlur stdDeviation="14" />
                  </filter>
                </defs>

                {/* Left continuous isometric face & column */}
                <polygon
                  points="52,150 300,274 300,655 52,550"
                  fill={`url(#cubeLeft-${activeTheme.id})`}
                />

                {/* Right continuous isometric face & column */}
                <polygon
                  points="548,150 300,274 300,655 548,550"
                  fill={`url(#cubeRight-${activeTheme.id})`}
                />

                {/* Top frosted glass isometric diamond face */}
                <polygon
                  points="300,26 548,150 300,274 52,150"
                  fill={`url(#cubeTop-${activeTheme.id})`}
                />

                {/* Soft diffused floating cap shadow centered on top diamond face */}
                <ellipse
                  cx="300"
                  cy="148"
                  rx="116"
                  ry="40"
                  fill="#0A0A0A"
                  fillOpacity="0.11"
                  filter="url(#capContactShadow)"
                />

                {/* Crisp specular glass bevels */}
                <polyline
                  points="52,150 300,26 548,150"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeOpacity="0.88"
                  strokeWidth="2.2"
                />
                <polyline
                  points="52,150 300,274 548,150"
                  fill="none"
                  stroke="url(#cubeEdgeHighlight)"
                  strokeWidth="2.6"
                />
                <line
                  x1="300"
                  y1="274"
                  x2="300"
                  y2="560"
                  stroke="#FFFFFF"
                  strokeOpacity="0.58"
                  strokeWidth="2"
                />
              </svg>
            </div>
          </div>

          {/* Front cumulus clouds overlapping pedestal base */}
          <div
            ref={cloudFrontRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-24 left-1/2 z-30 w-[148vw] max-w-[1740px] -translate-x-1/2 will-change-transform"
          >
            <img
              src="/assets/clouds-1.png"
              alt=""
              referrerPolicy="no-referrer"
              className="animate-cloud-right h-[225px] w-full object-cover opacity-95 sm:h-[265px]"
            />
          </div>

          {/* 4. Bottom interactive row: manual 3-color dots switcher + Buy Now button */}
          <div className="relative z-40 -mt-56 flex items-center justify-center gap-3 sm:-mt-64">
            <div
              role="group"
              aria-label="اختر لون الكاب"
              className="inline-flex h-[48px] items-center gap-2.5 rounded-full bg-black/[0.24] px-4 backdrop-blur-md shadow-[0_8px_24px_rgba(10,10,10,0.09)]"
            >
              {HERO_THEMES.map((theme, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    aria-label={`لون ${theme.label}`}
                    aria-pressed={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative h-[23px] w-[23px] rounded-full transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5CFF] ${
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
              onClick={() => onBuyThemeCap(activeTheme.productId)}
              className="inline-flex h-[48px] items-center gap-2 rounded-full bg-black/[0.28] px-5 text-[14.5px] font-bold text-white backdrop-blur-md shadow-[0_8px_24px_rgba(10,10,10,0.09)] transition-all duration-200 hover:bg-black/[0.42] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5CFF] whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="h-[16px] w-[16px]" strokeWidth={2.1} />
              <span>اطلب الآن</span>
            </button>
          </div>
        </div>
      </div>

      {/* Seamless fade into #FCFCFC canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-b from-transparent to-[#FCFCFC]"
      />
    </section>
  );
};
