import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { BRAND_NAME } from '../data/catalog';

interface FloatingHeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenMenu: () => void;
  onNavigate: (targetId: string) => void;
}

export const FloatingHeader: React.FC<FloatingHeaderProps> = ({
  cartCount,
  onOpenCart,
  onOpenMenu,
  onNavigate,
}) => {
  return (
    <header className="fixed top-3 left-4 right-4 z-50 pointer-events-none">
      <div className="pointer-events-auto mx-auto flex h-14 max-w-[1080px] items-center justify-between gap-6 rounded-[20px] border border-black/[0.04] bg-white/95 px-5 shadow-[0_8px_28px_rgba(10,10,10,0.06)] backdrop-blur-md">
        {/* Left: Black iconic brand mark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('hero');
          }}
          aria-label={`${BRAND_NAME} Home`}
          className="inline-flex h-10 items-center gap-2 text-[#0A0A0A] transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5CFF] shrink-0"
        >
          <svg
            width="28"
            height="24"
            viewBox="0 0 32 26"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M2 3H15V7H6.5V11H13.5V15H6.5V19H15V23H2V3Z"
              fill="currentColor"
            />
            <path
              d="M17.5 3H22.2L24.7 9.4L27.2 3H31.5L27 12.8L31.8 23H27.1L24.5 16.3L21.9 23H17.3L22.1 12.8L17.5 3Z"
              fill="currentColor"
            />
          </svg>
        </a>

        {/* Desktop navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-[14px] font-medium text-[#6B6B6B]"
        >
          <a
            href="#legends"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('legends');
            }}
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#0A0A0A]"
          >
            Legends
          </a>
          <a
            href="#originals"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('originals');
            }}
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#0A0A0A]"
          >
            Originals
          </a>
          <a
            href="#bestsellers"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('bestsellers');
            }}
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#0A0A0A]"
          >
            Best sellers
          </a>
          <a
            href="#faq"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('faq');
            }}
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#0A0A0A]"
          >
            FAQ
          </a>
        </nav>

        {/* Right: Bag icon + two-line menu icon */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={
              cartCount > 0
                ? `Open shopping bag (${cartCount} items)`
                : 'Open shopping bag'
            }
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-[#0A0A0A] transition-colors hover:bg-black/[0.05] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5CFF]"
          >
            <ShoppingBag className="h-[19px] w-[19px]" strokeWidth={1.85} />
            {cartCount > 0 && (
              <span
                data-testid="cart-badge"
                className="tabular-nums absolute right-1 top-1 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#0A5CFF] px-1 text-[10px] font-bold leading-none text-white"
              >
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open navigation menu"
            className="inline-flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-full text-[#0A0A0A] transition-colors hover:bg-black/[0.05] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5CFF]"
          >
            <span className="block h-[1.8px] w-[18px] rounded-full bg-current" />
            <span className="block h-[1.8px] w-[18px] rounded-full bg-current" />
          </button>
        </div>
      </div>
    </header>
  );
};
