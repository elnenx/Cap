import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CapProduct, PRODUCTS } from '../data/catalog';

gsap.registerPlugin(ScrollTrigger);

interface OriginalBrandsSectionProps {
  onSelectProduct: (product: CapProduct) => void;
}

export const OriginalBrandsSection: React.FC<OriginalBrandsSectionProps> = ({
  onSelectProduct,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const capRef = useRef<HTMLImageElement>(null);

  const originalCap =
    PRODUCTS.find((p) => p.id === 'cap-limited-1938') ?? PRODUCTS[2];

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current || !capRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        capRef.current,
        { y: 26, rotate: -3 },
        {
          y: -22,
          rotate: 4,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="originals"
      ref={sectionRef}
      className="relative w-full scroll-mt-24 bg-[#FCFCFC]"
    >
      {/* Full-width vivid royal-blue gradient block with soft blurred light blobs */}
      <div
        className="relative w-full overflow-x-clip px-6 pb-40 pt-16 text-center sm:pb-48 sm:pt-24 md:pb-56"
        style={{
          background: 'linear-gradient(180deg, #0033FF 0%, #1673FF 100%)',
        }}
      >
        {/* Soft ambient light blobs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/4 h-[340px] w-[340px] rounded-full bg-[#6BB6FF]/35 blur-[90px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-1/5 h-[300px] w-[300px] rounded-full bg-[#5CA8FF]/30 blur-[100px]"
        />

        <div className="relative z-10 mx-auto max-w-[960px]">
          <p className="text-[16px] font-medium tracking-[-0.01em] text-white/95 sm:text-[18px]">
            Original
          </p>
          <h2 className="font-display mt-0.5 text-[18.5vw] leading-[0.88] tracking-[-0.02em] text-white sm:text-[120px] md:text-[152px]">
            Brands
          </h2>
        </div>
      </div>

      {/* Big charcoal washed cap overlapping bottom edge of royal-blue block into white area */}
      <div className="relative z-20 mx-auto -mt-44 flex max-w-[440px] flex-col items-center px-6 sm:-mt-56 sm:max-w-[500px] md:-mt-64">
        <button
          type="button"
          onClick={() => onSelectProduct(originalCap)}
          aria-label={`Inspect ${originalCap.name}`}
          className="group relative flex w-full flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A5CFF]"
        >
          <img
            ref={capRef}
            src="/assets/cap-charcoal.png"
            alt="Charcoal washed Limited Edition 1938 vintage baseball cap"
            referrerPolicy="no-referrer"
            className="h-auto w-[280px] object-contain drop-shadow-[0_28px_32px_rgba(10,10,10,0.26)] transition-transform duration-300 group-hover:scale-[1.03] sm:w-[350px] md:w-[390px] will-change-transform"
          />
        </button>
      </div>

      {/* Below on white: Trusted Originals */}
      <div className="mx-auto max-w-[680px] px-6 pb-20 pt-6 text-center sm:pb-28 sm:pt-10">
        <h3 className="text-[32px] font-bold leading-[1.1] tracking-[-0.035em] text-[#0A0A0A] sm:text-[42px]">
          Trusted Originals
        </h3>
        <p className="mx-auto mt-3 max-w-[360px] text-[15px] leading-[1.6] text-[#6B6B6B] sm:max-w-[460px] sm:text-[16px]">
          Authentic caps curated from leading brands and verified retail
          partners.
        </p>
      </div>
    </section>
  );
};
