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

  const shippingTrackRef = useRef<HTMLDivElement>(null);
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
              scrub: 1.1,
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
                scrub: 1.1,
              },
            }
          );
        }
      }

      // Section B: Slow, purely scroll-driven tuk-tuk crossing over tall sticky track (scrub: 1.6)
      // Enlarged falling cardboard boxes & 2 caps tumbling cleanly out the back, fully reversible on scroll up
      if (shippingTrackRef.current && tuktukRef.current) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: shippingTrackRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.6,
          },
        });

        // Slow, weighty drive across the full sticky scroll distance from right edge to top-left exit
        tl.fromTo(
          tuktukRef.current,
          { xPercent: 112, y: 18, rotate: 0 },
          { xPercent: -122, y: -118, rotate: -6, duration: 1, ease: 'none' },
          0
        );

        // 4 enlarged branded boxes tumbling out sequentially with gravity-like acceleration
        if (box1Ref.current) {
          tl.fromTo(
            box1Ref.current,
            { opacity: 0, xPercent: 86, y: -12, rotate: -12, scale: 0.85 },
            { opacity: 1, duration: 0.04 },
            0.14
          );
          tl.to(
            box1Ref.current,
            {
              xPercent: 122,
              y: 225,
              rotate: 36,
              scale: 1.06,
              duration: 0.42,
              ease: 'power2.in',
            },
            0.14
          );
        }

        if (box2Ref.current) {
          tl.fromTo(
            box2Ref.current,
            { opacity: 0, xPercent: 34, y: -18, rotate: 10, scale: 0.85 },
            { opacity: 1, duration: 0.04 },
            0.27
          );
          tl.to(
            box2Ref.current,
            {
              xPercent: 56,
              y: 220,
              rotate: -42,
              scale: 1.04,
              duration: 0.42,
              ease: 'power2.in',
            },
            0.27
          );
        }

        if (box3Ref.current) {
          tl.fromTo(
            box3Ref.current,
            { opacity: 0, xPercent: -14, y: -26, rotate: -16, scale: 0.84 },
            { opacity: 1, duration: 0.04 },
            0.4
          );
          tl.to(
            box3Ref.current,
            {
              xPercent: -4,
              y: 210,
              rotate: 46,
              scale: 1.02,
              duration: 0.4,
              ease: 'power2.in',
            },
            0.4
          );
        }

        if (box4Ref.current) {
          tl.fromTo(
            box4Ref.current,
            { opacity: 0, xPercent: -52, y: -36, rotate: 14, scale: 0.84 },
            { opacity: 1, duration: 0.04 },
            0.52
          );
          tl.to(
            box4Ref.current,
            {
              xPercent: -40,
              y: 196,
              rotate: -34,
              scale: 1.04,
              duration: 0.38,
              ease: 'power2.in',
            },
            0.52
          );
        }

        // 2 enlarged caps tumbling out right after the boxes
        if (dropCap1Ref.current) {
          tl.fromTo(
            dropCap1Ref.current,
            { opacity: 0, xPercent: -44, y: -44, rotate: -18, scale: 0.82 },
            { opacity: 1, duration: 0.04 },
            0.6
          );
          tl.to(
            dropCap1Ref.current,
            {
              xPercent: -24,
              y: 175,
              rotate: 44,
              scale: 1.08,
              duration: 0.34,
              ease: 'power2.in',
            },
            0.6
          );
        }

        if (dropCap2Ref.current) {
          tl.fromTo(
            dropCap2Ref.current,
            { opacity: 0, xPercent: -74, y: -56, rotate: 22, scale: 0.82 },
            { opacity: 1, duration: 0.04 },
            0.69
          );
          tl.to(
            dropCap2Ref.current,
            {
              xPercent: -58,
              y: 185,
              rotate: -38,
              scale: 1.06,
              duration: 0.3,
              ease: 'power2.in',
            },
            0.69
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
        className="mx-auto flex max-w-[920px] scroll-mt-24 flex-col items-center px-6 pb-20 pt-8 text-center sm:pb-28 sm:pt-14"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white py-1 pl-1 pr-3.5 shadow-[0_2px_10px_rgba(10,10,10,0.03)]">
          <span className="rounded-full bg-[#ECECEE] px-2.5 py-0.5 text-[12px] font-semibold text-[#5E5E63]">
            New
          </span>
          <span className="text-[13px] font-medium text-[#6B6B6B]">
            The all new collection
          </span>
        </div>

        <h2 className="mt-4 text-[40px] font-bold leading-[1.06] tracking-[-0.035em] text-[#0A0A0A] sm:text-[52px] md:text-[60px]">
          For the
          <br />
          Legends
        </h2>

        {/* Interactive scroll-tilting Legends Navy/Beige Cap + soft elliptical shadow */}
        <button
          type="button"
          onClick={() => onSelectProduct(legendsCap)}
          aria-label={`View ${legendsCap.name} details`}
          className="group relative my-8 flex w-full max-w-[330px] flex-col items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A5CFF] sm:my-12 sm:max-w-[430px]"
        >
          <img
            ref={legendsCapRef}
            src="/assets/cap-legends.png"
            alt="Deep navy cap with sand beige brim from the Legends collection"
            referrerPolicy="no-referrer"
            className="relative z-10 h-auto w-full object-contain transition-transform duration-300 group-hover:scale-[1.03] will-change-transform"
          />
          <div
            ref={legendsShadowRef}
            aria-hidden="true"
            className="mt-1 h-7 w-[66%] rounded-full bg-black/25 blur-xl will-change-transform"
          />
        </button>

        <p className="max-w-[340px] text-[15.5px] leading-[1.6] text-[#6B6B6B] sm:max-w-[460px] sm:text-[16.5px]">
          The Legends collection is now live, featuring everyday caps crafted for
          comfort and timeless street style.
        </p>

        <button
          type="button"
          onClick={onShopLegends}
          className="mt-7 inline-flex h-12 items-center justify-center rounded-full bg-[#0A5CFF] px-8 text-[15px] font-semibold text-white shadow-[0_8px_22px_rgba(10,92,255,0.28)] transition-all duration-200 hover:bg-[#004CE6] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5CFF] whitespace-nowrap"
        >
          Shop Collection
        </button>
      </div>

      {/* Section B: Egypt Wide Shipping + Slow Sticky Scroll-Scrubbed Tuk-Tuk Track */}
      <div
        id="shipping"
        className="mx-auto flex max-w-[920px] scroll-mt-24 flex-col items-center px-6 pt-12 text-center sm:pt-20"
      >
        <h2 className="text-[36px] font-bold leading-[1.08] tracking-[-0.035em] text-[#0A0A0A] sm:text-[48px] md:text-[54px]">
          Egypt Wide
          <br />
          Shipping
        </h2>

        <p className="mt-4 max-w-[345px] text-[15.5px] leading-[1.6] text-[#6B6B6B] sm:max-w-[470px] sm:text-[16.5px]">
          Delivering to every governorate with trusted partners, rigid protective
          packaging, and live order tracking straight to your door.
        </p>

        <button
          type="button"
          onClick={onReadShipping}
          className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-[#EEEEEE] px-6 text-[14px] font-semibold text-[#0A0A0A] transition-colors duration-200 hover:bg-[#E2E2E4] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5CFF] whitespace-nowrap"
        >
          Read about shipping
        </button>
      </div>

      {/* Tall Sticky Scroll Track for Slow, Smooth, Purely Scroll-Controlled Tuk-Tuk + Enlarged Dropped Items */}
      <div
        ref={shippingTrackRef}
        data-testid="shipping-animation-stage"
        className="relative mt-4 h-[210vh] w-full sm:h-[225vh]"
      >
        <div className="sticky top-[74px] flex h-[calc(100svh-74px)] w-full items-center justify-center overflow-hidden">
          <div className="relative mx-auto flex h-full w-full max-w-[1220px] items-center justify-center">
            {/* Enlarged Falling Box 1 */}
            <img
              ref={box1Ref}
              src="/assets/box-1.png"
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute top-[28%] left-1/2 z-10 w-[134px] -translate-x-1/2 object-contain drop-shadow-[0_18px_20px_rgba(10,10,10,0.18)] sm:w-[172px] md:w-[200px] will-change-transform"
            />

            {/* Enlarged Falling Box 2 */}
            <img
              ref={box2Ref}
              src="/assets/box-2.png"
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute top-[30%] left-1/2 z-10 w-[128px] -translate-x-1/2 object-contain drop-shadow-[0_18px_20px_rgba(10,10,10,0.18)] sm:w-[164px] md:w-[192px] will-change-transform"
            />

            {/* Enlarged Falling Box 3 */}
            <img
              ref={box3Ref}
              src="/assets/box-3.png"
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute top-[31%] left-1/2 z-10 w-[124px] -translate-x-1/2 object-contain drop-shadow-[0_18px_20px_rgba(10,10,10,0.18)] sm:w-[158px] md:w-[186px] will-change-transform"
            />

            {/* Enlarged Falling Box 4 */}
            <img
              ref={box4Ref}
              src="/assets/box-4.png"
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute top-[29%] left-1/2 z-10 w-[132px] -translate-x-1/2 object-contain drop-shadow-[0_18px_20px_rgba(10,10,10,0.18)] sm:w-[168px] md:w-[196px] will-change-transform"
            />

            {/* Enlarged Falling Cap 1 */}
            <img
              ref={dropCap1Ref}
              src="/assets/cap-legends.png"
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute top-[30%] left-1/2 z-10 w-[142px] -translate-x-1/2 object-contain drop-shadow-[0_16px_18px_rgba(10,10,10,0.2)] sm:w-[182px] md:w-[214px] will-change-transform"
            />

            {/* Enlarged Falling Cap 2 */}
            <img
              ref={dropCap2Ref}
              src="/assets/cap-burgundy.png"
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute top-[32%] left-1/2 z-10 w-[136px] -translate-x-1/2 object-contain drop-shadow-[0_16px_18px_rgba(10,10,10,0.2)] sm:w-[174px] md:w-[206px] will-change-transform"
            />

            {/* Main Tuk-Tuk Layer (Black & Yellow Egyptian delivery tuk-tuk facing left) */}
            <img
              ref={tuktukRef}
              src="/assets/tuktuk.png"
              alt="CAPITAL delivery tuk-tuk carrying branded shipping boxes across Egypt"
              referrerPolicy="no-referrer"
              className="pointer-events-none relative z-20 w-[345px] max-w-none object-contain drop-shadow-[0_24px_26px_rgba(10,10,10,0.16)] sm:w-[480px] md:w-[570px] will-change-transform"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
