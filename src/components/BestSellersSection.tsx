import React, { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { BEST_SELLER_IDS, CapProduct, PRODUCTS } from '../data/catalog';
import { formatEGP } from '../utils/storeLogic';

interface BestSellersSectionProps {
  onViewAll: () => void;
  onSelectProduct: (product: CapProduct) => void;
  onQuickAdd: (product: CapProduct) => void;
}

export const BestSellersSection: React.FC<BestSellersSectionProps> = ({
  onViewAll,
  onSelectProduct,
  onQuickAdd,
}) => {
  const bestSellers = BEST_SELLER_IDS.map((id) =>
    PRODUCTS.find((p) => p.id === id)
  ).filter((p): p is CapProduct => Boolean(p));

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    containScroll: 'trimSnaps',
    dragFree: false,
  });

  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const [selectedSnap, setSelectedSnap] = useState(0);

  const syncButtons = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
    setSelectedSnap(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    syncButtons();
    emblaApi.on('select', syncButtons);
    emblaApi.on('reInit', syncButtons);
    return () => {
      emblaApi.off('select', syncButtons);
      emblaApi.off('reInit', syncButtons);
    };
  }, [emblaApi, syncButtons]);

  return (
    <section
      id="bestsellers"
      className="w-full scroll-mt-24 bg-[#FCFCFC] pb-20 pt-4 sm:pb-28 sm:pt-8"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        {/* Left-aligned heading + small grey "View all" pill */}
        <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-[32px] font-bold leading-[1.08] tracking-[-0.035em] text-[#0A0A0A] sm:text-[42px]">
              Best sellers
            </h2>
            <button
              type="button"
              onClick={onViewAll}
              className="mt-3 inline-flex h-9 items-center justify-center rounded-full bg-[#EEEEEE] px-4 text-[13px] font-semibold text-[#0A0A0A] transition-colors hover:bg-[#E2E2E4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5CFF] whitespace-nowrap"
            >
              View all
            </button>
          </div>
        </div>

        {/* Embla Horizontal Carousel */}
        <div className="relative mt-7">
          <div ref={emblaRef} className="overflow-hidden">
            <div className="flex gap-4 sm:gap-6">
              {bestSellers.map((product) => (
                <article
                  key={product.id}
                  className="min-w-0 flex-[0_0_80%] sm:flex-[0_0_44%] lg:flex-[0_0_31%]"
                >
                  <div className="group relative overflow-hidden rounded-[6px] bg-[#EFEFF1]">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      aria-label={`View ${product.name} details`}
                      className="block aspect-square w-full p-7 sm:p-9 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#0A5CFF]"
                    >
                      <img
                        src={product.image}
                        alt={`${product.name} ${product.colorName} cap`}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-contain drop-shadow-[0_14px_18px_rgba(10,10,10,0.14)] transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-[1.03]"
                      />
                    </button>

                    {/* Quick add button */}
                    <button
                      type="button"
                      onClick={() => onQuickAdd(product)}
                      aria-label={`Add ${product.name} to bag`}
                      className="absolute bottom-3.5 left-3.5 inline-flex h-9 items-center gap-1.5 rounded-full bg-white/90 px-3.5 text-[12.5px] font-semibold text-[#0A0A0A] shadow-sm backdrop-blur-sm transition-all duration-200 hover:bg-[#0A0A0A] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5CFF]"
                    >
                      <Plus className="h-3.5 w-3.5" strokeWidth={2.3} />
                      <span>Add</span>
                    </button>
                  </div>

                  {/* Clean product metadata below square photo */}
                  <div className="mt-3.5 flex flex-col items-start">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="text-left text-[16px] font-semibold leading-snug tracking-[-0.015em] text-[#0A0A0A] hover:text-[#0A5CFF] transition-colors"
                    >
                      {product.name}
                    </button>
                    <span className="mt-0.5 text-[13.5px] text-[#6B6B6B]">
                      {product.subtitle}
                    </span>
                    <span className="tabular-nums mt-2 text-[14.5px] font-semibold text-[#0A0A0A]">
                      {formatEGP(product.priceEgp)}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Left semi-transparent circular arrow when scrolled */}
          {canScrollPrev && (
            <button
              type="button"
              onClick={() => emblaApi?.scrollPrev()}
              aria-label="Previous best sellers"
              className="absolute left-2 top-[38%] z-20 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition-all hover:bg-black/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5CFF]"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={2} />
            </button>
          )}

          {/* Right semi-transparent circular arrow matching video */}
          {canScrollNext && (
            <button
              type="button"
              onClick={() => emblaApi?.scrollNext()}
              aria-label="Next best sellers"
              data-testid="bestsellers-next"
              className="absolute right-2 top-[38%] z-20 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition-all hover:bg-black/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5CFF]"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={2} />
            </button>
          )}

          {/* Subtle snap indicator dots */}
          <div
            aria-label="Carousel position"
            className="mt-6 flex items-center justify-center gap-1.5"
          >
            {bestSellers.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => emblaApi?.scrollTo(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-200 ${
                  selectedSnap === idx
                    ? 'w-5 bg-[#0A0A0A]'
                    : 'w-1.5 bg-black/15 hover:bg-black/30'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
