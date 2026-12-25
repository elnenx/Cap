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
  // Always starts on Black (index 0) and switches ONLY when the user clicks the bottom color dots
  const [activeIndex, setActiveIndex] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const titleParallaxRef = useRef<HTMLDivElement>(null);
  const capParallaxRef = useRef<HTMLDivElement>(null);
  const cloudFrontRef = useRef<HTMLDivElement>(null);
  const cloudBackRef = useRef<HTMLDivElement>(null);
  const pedestalRef = useRef<HTMLDivElement>(null);

  const activeTheme: HeroTheme = HERO_THEMES[activeIndex];

  // Scroll animation: cumulus clouds billow upward/outward while the floating cap rises slowly over CAPITAL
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

      // Giant title gently sinks and softens as the cap glides slowly over it
      if (titleParallaxRef.current) {
        tl.to(
          titleParallaxRef.current,
          { y: 58, scale: 0.94, opacity: 0.36, ease: 'none' },
          0
        );
      }

      // Floating cap rises slowly upward right across the CAPITAL display word
      if (capParallaxRef.current) {
        tl.to(
          capParallaxRef.current,
          { y: -190, scale: 1.08, rotate: -3, ease: 'none' },
          0
        );
      }

      // Sculptural isometric pedestal lifts gently with its fading vertical columns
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

      {/* Primary 100svh Viewport Composition: Badge, CAPITAL, Floating Cap, Emerging Bottom Cube + Clouds, Controls */}
      <div className="relative z-10 flex h-[100svh] min-h-[700px] w-full flex-col items-center px-4 pt-[94px] text-center sm:pt-[106px]">
        {/* 1. Badge pill + Giant condensed rounded display title */}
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
            className="font-display mt-3 select-none text-[18.5vw] leading-[0.9] tracking-[0.02em] transition-colors duration-500 ease-in-out sm:text-[14vw] md:text-[128px] lg:text-[152px]"
            style={{
              color: activeTheme.titleColor,
              textShadow: activeTheme.isDark
                ? '0 10px 30px rgba(0, 0, 0, 0.55)'
                : 'none',
            }}
          >
            {BRAND_NAME}
          </h1>
        </div>

        {/* 2. Floating 3/4 Cap (strictly above title layer so it rises slowly over ELNENX on scroll) */}
        <div
          ref={capParallaxRef}
          className="relative z-30 mt-2 flex w-full items-center justify-center sm:mt-3 will-change-transform"
        >
          {/* Soft atmospheric rim-glow behind jet-black cap so dark cutting details pop crisply on obsidian */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[270px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-500 sm:h-[320px] sm:w-[390px]"
            style={{
              opacity: activeTheme.isDark ? 1 : 0,
              background:
                'radial-gradient(circle, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.06) 46%, rgba(255,255,255,0) 74%)',
            }}
          />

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
                  filter: theme.isDark
                    ? 'drop-shadow(0 28px 32px rgba(0, 0, 0, 0.72))'
                    : 'drop-shadow(0 26px 26px rgba(10, 10, 10, 0.22))',
                }}
              />
            ))}
          </div>
        </div>

        {/* 3. Sculptural Frosted Isometric Cube Emerging from Bottom of Viewport + Volumetric Cumulus Clouds */}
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
              style={{ opacity: activeTheme.isDark ? 0.52 : 0.95 }}
            />
          </div>

          {/* Wide Isometric Frosted Pedestal emerging cleanly from bottom edge and continuing into soft vertical columns */}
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

                  {/* Left vertical column: sunlit face dissolving softly into #FCFCFC below fold */}
                  <linearGradient
                    id={`cubeLeft-${activeTheme.id}`}
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor={activeTheme.cubeLeftTop} />
                    <stop offset="52%" stopColor={activeTheme.cubeLeftBottom} />
                    <stop offset="94%" stopColor="#FCFCFC" stopOpacity="0" />
                  </linearGradient>

                  {/* Right vertical column: deeper shaded facet creating sharp architectural depth */}
                  <linearGradient
                    id={`cubeRight-${activeTheme.id}`}
                    x1="0%"
                    y1="0%"
                    x2="15%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor={activeTheme.cubeRightTop} />
                    <stop offset="56%" stopColor={activeTheme.cubeRightBottom} />
                    <stop offset="94%" stopColor="#FCFCFC" stopOpacity="0" />
                  </linearGradient>

                  <filter
                    id="pedestalCapGlow"
                    x="-25%"
                    y="-40%"
                    width="150%"
                    height="180%"
                  >
                    <feGaussianBlur stdDeviation="16" />
                  </filter>
                </defs>

                {/* Left continuous isometric face & fading vertical column */}
                <polygon
                  points="40,148 300,278 300,578 40,468"
                  fill={`url(#cubeLeft-${activeTheme.id})`}
                />

                {/* Right continuous shaded isometric face & fading vertical column */}
                <polygon
                  points="560,148 300,278 300,578 560,468"
                  fill={`url(#cubeRight-${activeTheme.id})`}
                />

                {/* Top frosted diamond face */}
                <polygon
                  points="300,18 560,148 300,278 40,148"
                  fill={`url(#cubeTop-${activeTheme.id})`}
                />

                {/* Soft ambient shadow centered on the top diamond */}
                <ellipse
                  cx="300"
                  cy="144"
                  rx="112"
                  ry="36"
                  fill="#0A0A0A"
                  fillOpacity={activeTheme.isDark ? '0.32' : '0.06'}
                  filter="url(#pedestalCapGlow)"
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
                  y2="500"
                  stroke={activeTheme.cubeEdge}
                  strokeOpacity="0.5"
                  strokeWidth="1.8"
                />
              </svg>
            </div>
          </div>

          {/* Front volumetric cumulus clouds wrapping the left shoulder and lower pedestal edges */}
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
