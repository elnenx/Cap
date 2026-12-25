import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CapProduct, PRODUCTS } from '../data/catalog';

gsap.registerPlugin(ScrollTrigger);

interface LegendsAndShippingSectionProps {
  onShopLegends: () => void;
  onReadShipping: () => void;
  onSelectProduct: (product: CapProduct) => void;
}

export const LegendsAndShippingSection: React.FC<
  LegendsAndShippingSectionProps
> = ({ onShopLegends, onReadShipping, onSelectProduct }) => {
  const legendsSectionRef = useRef<HTMLDivElement>(null);
  const legendsCapRef = useRef<HTMLImageElement>(null);
  const legendsShadowRef = useRef<HTMLDivElement>(null);

  const shippingStageRef = useRef<HTMLDivElement>(null);
  const tuktukRef = useRef<HTMLImageElement>(null);
  const box1Ref = useRef<HTMLImageElement>(null);
  const box2Ref = useRef<HTMLImageElement>(null);
  const box3Ref = useRef<HTMLImageElement>(null);
  const box4Ref = useRef<HTMLImageElement>(null);
  const dropCap1Ref = useRef<HTMLImageElement>(null);
  const dropCap2Ref = useRef<HTMLImageElement>(null);

  const legendsCap =
    PRODUCTS.find((p) => p.id === 'cap-legends-navy') ?? PRODUCTS[3];

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Section A: Navy/beige cap subtly rotates and shifts as user scrolls
      if (legendsSectionRef.current && legendsCapRef.current) {
        gsap.fromTo(
          legendsCapRef.current,
          { rotate: -9, x: -16, y: 14 },
          {
            rotate: 9,
            x: 16,
            y: -14,
            ease: 'none',
            scrollTrigger: {
              trigger: legendsSectionRef.current,
              start: 'top 85%',
              end: 'bottom 15%',
              scrub: 1,
            },
          }
        );

        if (legendsShadowRef.current) {
          gsap.fromTo(
            legendsShadowRef.current,
            { scaleX: 0.9, x: -10, opacity: 0.2 },
            {
              scaleX: 1.08,
              x: 10,
              opacity: 0.34,
              ease: 'none',
              scrollTrigger: {
                trigger: legendsSectionRef.current,
                start: 'top 85%',
                end: 'bottom 15%',
                scrub: 1,
              },
            }
          );
        }
      }

      // Section B: Scroll-scrubbed Egypt Wide Shipping tuk-tuk + 4 boxes + 2 caps (scrub: 1, reversible)
      if (shippingStageRef.current && tuktukRef.current) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: shippingStageRef.current,
            start: 'top 88%',
            end: 'bottom 10%',
            scrub: 1,
          },
        });

        // Tuk-tuk drives smoothly from right edge across screen and exits top-left
        tl.fromTo(
          tuktukRef.current,
          { xPercent: 115, y: 24, rotate: 0 },
          { xPercent: -125, y: -96, rotate: -6, duration: 1, ease: 'none' },
          0
        );

        // Staggered falling boxes from the back cargo area with gravity-like vertical acceleration & rotation
        if (box1Ref.current) {
          tl.fromTo(
            box1Ref.current,
            { opacity: 0, xPercent: 80, y: -10, rotate: -10, scale: 0.85 },
            { opacity: 1, duration: 0.05 },
            0.16
          );
          tl.to(
            box1Ref.current,
            { xPercent: 115, y: 185, rotate: 38, scale: 1, duration: 0.42, ease: 'power2.in' },
            0.16
          );
        }

        if (box2Ref.current) {
          tl.fromTo(
            box2Ref.current,
            { opacity: 0, xPercent: 32, y: -16, rotate: 8, scale: 0.85 },
            { opacity: 1, duration: 0.05 },
            0.29
          );
          tl.to(
            box2Ref.current,
            { xPercent: 52, y: 175, rotate: -42, scale: 0.96, duration: 0.42, ease: 'power2.in' },
            0.29
          );
        }

        if (box3Ref.current) {
          tl.fromTo(
            box3Ref.current,
            { opacity: 0, xPercent: -12, y: -22, rotate: -16, scale: 0.82 },
            { opacity: 1, duration: 0.05 },
            0.41
          );
          tl.to(
            box3Ref.current,
            { xPercent: -2, y: 162, rotate: 48, scale: 0.92, duration: 0.4, ease: 'power2.in' },
            0.41
          );
        }

        if (box4Ref.current) {
          tl.fromTo(
            box4Ref.current,
            { opacity: 0, xPercent: -48, y: -32, rotate: 14, scale: 0.84 },
            { opacity: 1, duration: 0.05 },
            0.52
          );
          tl.to(
            box4Ref.current,
            { xPercent: -35, y: 152, rotate: -34, scale: 0.95, duration: 0.38, ease: 'power2.in' },
            0.52
          );
        }

        // Two caps tumble out after the cardboard boxes
        if (dropCap1Ref.current) {
          tl.fromTo(
            dropCap1Ref.current,
            { opacity: 0, xPercent: -42, y: -42, rotate: -18, scale: 0.8 },
            { opacity: 1, duration: 0.05 },
            0.57
          );
          tl.to(
            dropCap1Ref.current,
            { xPercent: -26, y: 128, rotate: 52, scale: 0.96, duration: 0.36, ease: 'power2.in' },
            0.57
          );
        }

        if (dropCap2Ref.current) {
          tl.fromTo(
            dropCap2Ref.current,
            { opacity: 0, xPercent: -68, y: -52, rotate: 24, scale: 0.78 },
            { opacity: 1, duration: 0.05 },
            0.65
          );
          tl.to(
            dropCap2Ref.current,
            { xPercent: -52, y: 138, rotate: -44, scale: 0.94, duration: 0.34, ease: 'power2.in' },
            0.65
          );
        }
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative bg-[#FCFCFC]">
      {/* Section A: For the Legends */}
      <div
        id="legends"
        ref={legendsSectionRef}
        className="mx-auto flex max-w-[920px] scroll-mt-24 flex-col items-center px-6 pb-20 pt-10 text-center sm:pb-28 sm:pt-16"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white py-1 pl-1 pr-3.5 shadow-[0_2px_10px_rgba(10,10,10,0.03)]">
          <span className="rounded-full bg-[#ECECEE] px-2.5 py-0.5 text-[12px] font-semibold text-[#5E5E63]">
            New
          </span>
          <span className="text-[12.5px] font-medium text-[#6B6B6B]">
            The all new collection
          </span>
        </div>

        <h2 className="mt-4 text-[40px] font-bold leading-[1.04] tracking-[-0.04em] text-[#0A0A0A] sm:text-[52px] md:text-[60px]">
          For the
          <br />
          Legends
        </h2>

        {/* Interactive scroll-tilting Legends Navy/Beige Cap + soft elliptical shadow */}
        <button
          type="button"
          onClick={() => onSelectProduct(legendsCap)}
          aria-label={`Inspect ${legendsCap.name}`}
          className="group relative my-8 flex w-full max-w-[330px] flex-col items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A5CFF] sm:my-12 sm:max-w-[430px]"
        >
          <img
            ref={legendsCapRef}
            src="/assets/cap-legends.png"
            alt="Deep navy structured cap with warm beige brim from the Legends collection"
            referrerPolicy="no-referrer"
            className="relative z-10 h-auto w-full object-contain transition-transform duration-300 group-hover:scale-[1.03] will-change-transform"
          />
          <div
            ref={legendsShadowRef}
            aria-hidden="true"
            className="mt-1 h-7 w-[66%] rounded-full bg-black/25 blur-xl will-change-transform"
          />
        </button>

        <p className="max-w-[340px] text-[15px] leading-[1.6] text-[#6B6B6B] sm:max-w-[460px] sm:text-[16px]">
          The Legends collection is now live with premium everyday cap
          essentials designed for modern daily wear.
        </p>

        <button
          type="button"
          onClick={onShopLegends}
          className="mt-7 inline-flex h-12 items-center justify-center rounded-full bg-[#0A5CFF] px-7 text-[15px] font-semibold tracking-[-0.01em] text-white shadow-[0_8px_22px_rgba(10,92,255,0.28)] transition-all duration-200 hover:bg-[#004CE6] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5CFF] whitespace-nowrap"
        >
          Shop Collection
        </button>
      </div>

      {/* Section B: Egypt Wide Shipping + Scroll-Scrubbed Tuk-Tuk Scene */}
      <div
        id="shipping"
        className="mx-auto flex max-w-[920px] scroll-mt-24 flex-col items-center px-6 pt-12 text-center sm:pt-20"
      >
        <h2 className="text-[36px] font-bold leading-[1.06] tracking-[-0.04em] text-[#0A0A0A] sm:text-[48px] md:text-[54px]">
          Egypt Wide
          <br />
          Shipping
        </h2>

        <p className="mt-4 max-w-[340px] text-[15px] leading-[1.6] text-[#6B6B6B] sm:max-w-[460px] sm:text-[16px]">
          We deliver Egyptwide with trusted shipping partners, secure packaging,
          and order tracking included.
        </p>

        <button
          type="button"
          onClick={onReadShipping}
          className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-[#EEEEEE] px-6 text-[14px] font-semibold tracking-[-0.01em] text-[#0A0A0A] transition-colors duration-200 hover:bg-[#E2E2E4] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5CFF] whitespace-nowrap"
        >
          Read about shipping
        </button>
      </div>

      {/* Full-width ScrollTrigger Tuk-Tuk Animation Stage */}
      <div
        ref={shippingStageRef}
        data-testid="shipping-animation-stage"
        className="relative mt-6 h-[340px] w-full overflow-hidden sm:h-[420px] md:h-[470px]"
      >
        <div className="relative mx-auto flex h-full max-w-[1160px] items-center justify-center">
          {/* Falling Box 1 */}
          <img
            ref={box1Ref}
            src="/assets/box-1.png"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute top-[32%] left-1/2 z-10 w-[86px] -translate-x-1/2 object-contain drop-shadow-[0_14px_16px_rgba(10,10,10,0.16)] sm:w-[110px] md:w-[126px] will-change-transform"
          />

          {/* Falling Box 2 */}
          <img
            ref={box2Ref}
            src="/assets/box-2.png"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute top-[34%] left-1/2 z-10 w-[82px] -translate-x-1/2 object-contain drop-shadow-[0_14px_16px_rgba(10,10,10,0.16)] sm:w-[104px] md:w-[118px] will-change-transform"
          />

          {/* Falling Box 3 */}
          <img
            ref={box3Ref}
            src="/assets/box-3.png"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute top-[35%] left-1/2 z-10 w-[76px] -translate-x-1/2 object-contain drop-shadow-[0_14px_16px_rgba(10,10,10,0.16)] sm:w-[96px] md:w-[112px] will-change-transform"
          />

          {/* Falling Box 4 */}
          <img
            ref={box4Ref}
            src="/assets/box-4.png"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute top-[33%] left-1/2 z-10 w-[84px] -translate-x-1/2 object-contain drop-shadow-[0_14px_16px_rgba(10,10,10,0.16)] sm:w-[108px] md:w-[122px] will-change-transform"
          />

          {/* Falling Cap 1 */}
          <img
            ref={dropCap1Ref}
            src="/assets/cap-legends.png"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute top-[34%] left-1/2 z-10 w-[78px] -translate-x-1/2 object-contain drop-shadow-[0_12px_14px_rgba(10,10,10,0.16)] sm:w-[98px] md:w-[112px] will-change-transform"
          />

          {/* Falling Cap 2 */}
          <img
            ref={dropCap2Ref}
            src="/assets/cap-burgundy.png"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute top-[36%] left-1/2 z-10 w-[74px] -translate-x-1/2 object-contain drop-shadow-[0_12px_14px_rgba(10,10,10,0.16)] sm:w-[94px] md:w-[108px] will-change-transform"
          />

          {/* Main Tuk-Tuk Layer (Black & Yellow Egyptian delivery tuk-tuk facing left) */}
          <img
            ref={tuktukRef}
            src="/assets/tuktuk.png"
            alt="CAPITAL Egypt-wide delivery tuk-tuk carrying stacked shipping boxes"
            referrerPolicy="no-referrer"
            className="pointer-events-none relative z-20 w-[330px] max-w-none object-contain drop-shadow-[0_22px_24px_rgba(10,10,10,0.16)] sm:w-[460px] md:w-[540px] will-change-transform"
          />
        </div>
      </div>
    </section>
  );
};
