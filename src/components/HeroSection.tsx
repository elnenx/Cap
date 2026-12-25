import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShoppingBag } from 'lucide-react';
import { BRAND_NAME, HERO_THEMES, HeroTheme } from '../data/catalog';
import { RapMotionGraphics } from './RapMotionGraphics';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onBuyThemeCap: (productId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onBuyThemeCap }) => {
  // Always starts on Black (index 0) and switches ONLY when the user clicks the bottom color dots
  const [activeIndex, setActiveIndex] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const rapMotionRef = useRef<HTMLDivElement>(null);
  const titleParallaxRef = useRef<HTMLDivElement>(null);
  const capParallaxRef = useRef<HTMLDivElement>(null);
  const cloudFrontRef = useRef<HTMLDivElement>(null);
  const cloudBackRef = useRef<HTMLDivElement>(null);
  const pedestalRef = useRef<HTMLDivElement>(null);

  const activeTheme: HeroTheme = HERO_THEMES[activeIndex];

  // Scroll animation: cumulus clouds billow upward/outward while the floating cap rises slowly over ELNENX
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

      // Upper Ankh & rap motion graphics drift softly upward and fade out on scroll
      if (rapMotionRef.current) {
        tl.to(
          rapMotionRef.current,
          { y: -64, opacity: 0.18, ease: 'none' },
          0
        );
      }

      // Giant title gently sinks and softens as the cap glides slowly over it
      if (titleParallaxRef.current) {
        tl.to(
          titleParallaxRef.current,
          { y: 58, scale: 0.94, opacity: 0.36, ease: 'none' },
          0
        );
      }

      // Floating cap rises slowly upward right across the ELNENX display word
      if (capParallaxRef.current) {
        tl.to(
          capParallaxRef.current,
          { y: -190, scale: 1.08, rotate: -3, ease: 'none' },
          0
        );
      }

      // Sculptural isometric pedestal lifts gently
      if (pedestalRef.current) {
        tl.to(pedestalRef.current, { y: -74, ease: 'none' }, 0);
      }

      // Volumetric cumulus clouds roll faster upward & outward than the cap
      if (cloudBackRef.current) {
        tl.to(
          cloudBackRef.current,
          { yPercent: -52, xPercent: -7, scale: 1.12, ease: 'none' },
          0
        );
      }
      if (cloudFrontRef.current) {
        tl.to(
          cloudFrontRef.current,
          { yPercent: -78, xPercent: 8, scale: 1.18, ease: 'none' },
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
      className="relative isolate w-full overflow-x-clip"
    >
      {/* Cross-fading full-bleed 3-stop atmospheric backdrop (compositor-only 500ms opacity transition) */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {HERO_THEMES.map((theme, idx) => (
          <div
            key={theme.id}
            aria-hidden="true"
            className="absolute inset-0 transition-opacity duration-500 ease-in-out"
            style={{
              opacity: idx === activeIndex ? 1 : 0,
              background: `linear-gradient(180deg, ${theme.gradientTop} 0%, ${theme.gradientTop} 15%, ${theme.gradientMid} 44%, ${theme.gradientBottom} 76%, ${theme.gradientMid} 89%, #FCFCFC 100%)`,
            }}
          />
        ))}
      </div>

      {/* Primary 100svh Viewport Composition: Upper Ankh/Rap Motion Graphics, Badge, ELNENX, Clean Floating Cap, Mid-Fading Cube + Clouds, Controls */}
      <div className="relative z-10 flex h-[100svh] min-h-[700px] w-full flex-col items-center px-4 pt-[94px] text-center sm:pt-[106px]">
        {/* Upper Egyptian Rap & Ankh Motion Graphics Layer */}
        <div
          ref={rapMotionRef}
          className="pointer-events-none absolute inset-x-0 top-0 z-[5] will-change-transform"
        >
          <RapMotionGraphics
            themeId={activeTheme.id}
            isDark={Boolean(activeTheme.isDark)}
          />
        </div>

        {/* 1. Badge pill + Giant bold fierce rap display title */}
        <div
          ref={titleParallaxRef}
          className="relative z-10 flex flex-col items-center will-change-transform"
        >
          <div
            className="inline-flex items-center gap-2 rounded-full py-1 pl-1 pr-3.5 backdrop-blur-sm transition-colors duration-500 ease-in-out"
            style={{
              backgroundColor: activeTheme.badgeBg,
              border: `1px solid ${activeTheme.badgeBorder}`,
            }}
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
              className="text-[13px] font-medium tracking-[-0.01em] transition-colors duration-500 ease-in-out"
              style={{ color: activeTheme.badgeText }}
            >
              Limited edition caps
            </span>
          </div>

          <h1
            className="font-display mt-5 select-none text-[19vw] leading-[0.88] tracking-[0.04em] uppercase transition-colors duration-500 ease-in-out sm:mt-2.5 sm:text-[15vw] md:text-[138px] lg:text-[164px]"
            style={{
              color: activeTheme.titleColor,
              textShadow: activeTheme.isDark
                ? '0 10px 28px rgba(0, 0, 0, 0.6)'
                : 'none',
            }}
          >
            {BRAND_NAME}
          </h1>
        </div>

        {/* 2. Clean Floating 3/4 Cap — ZERO shadow or glow underneath/behind so the cap floats purely on its own */}
        <div
          ref={capParallaxRef}
          className="relative z-30 mt-2 flex w-full items-center justify-center sm:mt-3 will-change-transform"
        >
          <div className="animate-cap-float relative h-[225px] w-[265px] sm:h-[268px] sm:w-[318px] md:h-[296px] md:w-[350px]">
            {HERO_THEMES.map((theme, idx) => (
              <img
                key={theme.id}
                src={theme.image}
                alt={`${BRAND_NAME} ${theme.label} distressed cutting rap cap`}
                referrerPolicy="no-referrer"
                className="pointer-events-none absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ease-in-out"
                style={{
                  opacity: idx === activeIndex ? 1 : 0,
                }}
              />
            ))}
          </div>
        </div>

        {/* 3. Sculptural Isometric Cube Pedestal (fading smoothly from the middle downward) + Volumetric Cumulus Clouds */}
        <div className="pointer-events-none absolute inset-x-0 bottom-[-142px] flex flex-col items-center sm:bottom-[-165px]">
          {/* Back billowing cumulus cloud bank peeking above and behind the cube */}
          <div
            ref={cloudBackRef}
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 z-10 w-[160vw] max-w-[1860px] -translate-x-1/2 [mask-image:linear-gradient(to_bottom,transparent_0%,black_20%,black_78%,transparent_100%)] will-change-transform sm:-top-28"
          >
            <img
              src="/assets/clouds-2.png"
              alt=""
              referrerPolicy="no-referrer"
              className="animate-cloud-left h-[285px] w-full object-cover transition-opacity duration-500 sm:h-[350px]"
              style={{ opacity: activeTheme.isDark ? 0.5 : 0.95 }}
            />
          </div>

          {/* Wide Isometric Frosted Pedestal — crisp upper half, starts dissolving cleanly from the middle downward */}
          <div
            ref={pedestalRef}
            className="relative z-20 flex w-full justify-center will-change-transform"
          >
            <div className="relative w-[92vw] max-w-[430px] sm:w-[480px] sm:max-w-none md:w-[540px]">
              <svg
                viewBox="0 0 600 580"
                className="h-auto w-full overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  {/* Top diamond: shaded apex fading toward lit front rim */}
                  <linearGradient
                    id={`cubeTop-${activeTheme.id}`}
                    x1="55%"
                    y1="0%"
                    x2="35%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor={activeTheme.cubeTopApex} />
                    <stop offset="62%" stopColor={activeTheme.cubeTopBase} />
                    <stop
                      offset="100%"
                      stopColor={activeTheme.isDark ? '#545460' : '#FFFFFF'}
                      stopOpacity={activeTheme.isDark ? '0.94' : '0.96'}
                    />
                  </linearGradient>

                  {/* Left vertical face */}
                  <linearGradient
                    id={`cubeLeft-${activeTheme.id}`}
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor={activeTheme.cubeLeftTop} />
                    <stop offset="65%" stopColor={activeTheme.cubeLeftBottom} />
                    <stop offset="100%" stopColor={activeTheme.cubeLeftBottom} stopOpacity="0" />
                  </linearGradient>

                  {/* Right vertical face */}
                  <linearGradient
                    id={`cubeRight-${activeTheme.id}`}
                    x1="0%"
                    y1="0%"
                    x2="15%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor={activeTheme.cubeRightTop} />
                    <stop offset="65%" stopColor={activeTheme.cubeRightBottom} />
                    <stop offset="100%" stopColor={activeTheme.cubeRightBottom} stopOpacity="0" />
                  </linearGradient>

                  {/* Vertical alpha mask: keeps upper half sharp and fades smoothly to invisible starting right from the middle */}
                  <linearGradient
                    id={`pedestalMidFadeGrad-${activeTheme.id}`}
                    gradientUnits="userSpaceOnUse"
                    x1="0"
                    y1="18"
                    x2="0"
                    y2="340"
                  >
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
                    <stop offset="34%" stopColor="#FFFFFF" stopOpacity="0.96" />
                    <stop offset="56%" stopColor="#FFFFFF" stopOpacity="0.34" />
                    <stop offset="78%" stopColor="#FFFFFF" stopOpacity="0.06" />
                    <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                  </linearGradient>
                  <mask id={`pedestalMidFade-${activeTheme.id}`}>
                    <rect
                      x="0"
                      y="0"
                      width="600"
                      height="580"
                      fill={`url(#pedestalMidFadeGrad-${activeTheme.id})`}
                    />
                  </mask>
                </defs>

                <g mask={`url(#pedestalMidFade-${activeTheme.id})`}>
                  {/* Left continuous isometric face */}
                  <polygon
                    points="40,148 300,278 300,578 40,468"
                    fill={`url(#cubeLeft-${activeTheme.id})`}
                  />

                  {/* Right continuous shaded isometric face */}
                  <polygon
                    points="560,148 300,278 300,578 560,468"
                    fill={`url(#cubeRight-${activeTheme.id})`}
                  />

                  {/* Top frosted diamond face — clean surface with zero cap shadow ellipse */}
                  <polygon
                    points="300,18 560,148 300,278 40,148"
                    fill={`url(#cubeTop-${activeTheme.id})`}
                  />

                  {/* Crisp specular architectural edges */}
                  <polyline
                    points="40,148 300,278 560,148"
                    fill="none"
                    stroke={activeTheme.cubeEdge}
                    strokeWidth="2.4"
                  />
                  <polyline
                    points="40,148 300,18 560,148"
                    fill="none"
                    stroke={activeTheme.cubeEdge}
                    strokeOpacity="0.65"
                    strokeWidth="1.6"
                  />
                  <line
                    x1="300"
                    y1="278"
                    x2="300"
                    y2="410"
                    stroke={activeTheme.cubeEdge}
                    strokeOpacity="0.5"
                    strokeWidth="1.8"
                  />
                </g>
              </svg>
            </div>
          </div>

          {/* Front volumetric cumulus clouds wrapping the fading middle & lower pedestal edges */}
          <div
            ref={cloudFrontRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-[26px] left-1/2 z-30 w-[166vw] max-w-[1920px] -translate-x-1/2 [mask-image:linear-gradient(to_bottom,transparent_0%,black_20%,black_78%,transparent_100%)] will-change-transform sm:top-[48px]"
          >
            <img
              src="/assets/clouds-1.png"
              alt=""
              referrerPolicy="no-referrer"
              className="animate-cloud-right h-[280px] w-full object-cover transition-opacity duration-500 sm:h-[340px]"
              style={{ opacity: activeTheme.isDark ? 0.62 : 0.95 }}
            />
          </div>
        </div>

        {/* 4. Bottom Interactive Row: Manual 3-color dots switcher + Buy Now pill */}
        <div className="absolute bottom-7 left-1/2 z-40 flex -translate-x-1/2 items-center justify-center gap-3 sm:bottom-9">
          <div
            role="group"
            aria-label="Choose cap color"
            className={`inline-flex h-[46px] items-center gap-2.5 rounded-full px-3.5 backdrop-blur-md transition-colors duration-500 ${
              activeTheme.isDark
                ? 'border border-white/20 bg-white/15 shadow-[0_10px_28px_rgba(0,0,0,0.45)]'
                : 'bg-[#7A7A7D]/45 shadow-[0_8px_24px_rgba(10,10,10,0.08)]'
            }`}
          >
            {HERO_THEMES.map((theme, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={theme.id}
                  type="button"
                  aria-label={`Select ${theme.label} theme`}
                  aria-pressed={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative h-[22px] w-[22px] rounded-full transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5CFF] ${
                    isActive
                      ? 'scale-105 ring-[2.5px] ring-white shadow-sm'
                      : 'opacity-90 hover:scale-105 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: theme.dotColor }}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => onBuyThemeCap(activeTheme.productId)}
            className={`inline-flex h-[46px] items-center gap-2 rounded-full px-5 text-[14.5px] font-semibold text-white backdrop-blur-md transition-all duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5CFF] whitespace-nowrap shrink-0 ${
              activeTheme.isDark
                ? 'border border-white/20 bg-white/18 shadow-[0_10px_28px_rgba(0,0,0,0.45)] hover:bg-white/28'
                : 'bg-[#76767A]/65 shadow-[0_8px_24px_rgba(10,10,10,0.09)] hover:bg-[#5E5E62]/80'
            }`}
          >
            <ShoppingBag className="h-[15.5px] w-[15.5px]" strokeWidth={2.1} />
            <span>Buy now</span>
          </button>
        </div>
      </div>

      {/* Seamless transition buffer below 100svh fold so pedestal columns dissolve cleanly into #FCFCFC */}
      <div aria-hidden="true" className="pointer-events-none h-[175px] w-full" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-b from-transparent to-[#FCFCFC]"
      />
    </section>
  );
};
