import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BRAND_NAME, FAQ_ITEMS, FOOTER_WORD } from '../data/catalog';

export type InfoModalType = 'shipping' | 'returns' | 'contact' | 'terms' | 'privacy';

interface FaqAndFooterSectionProps {
  onNavigate: (targetId: string) => void;
  onOpenCatalog: () => void;
  onOpenInfo: (topic: InfoModalType) => void;
}

const AnimatedFaqBoxIcon: React.FC<{ isOpen: boolean }> = ({ isOpen }) => {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0 overflow-visible"
    >
      {/* Box base body */}
      <motion.rect
        x="4"
        y="15"
        width="28"
        height="16"
        rx="3.5"
        animate={{
          fill: isOpen ? '#D92027' : '#58595E',
        }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
      />
      {/* Subtle bottom inner crease */}
      <rect
        x="11"
        y="21"
        width="14"
        height="2.2"
        rx="1.1"
        fill="#FFFFFF"
        fillOpacity={isOpen ? 0.35 : 0.22}
      />
      {/* Animated lid lifting & rotating smoothly when open */}
      <motion.g
        style={{ originX: '4px', originY: '15px' }}
        animate={
          isOpen
            ? { rotate: -26, y: -4.5, x: -0.5 }
            : { rotate: 0, y: 0, x: 0 }
        }
        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.path
          d="M3.5 11.2C3.5 9.98 4.48 9 5.7 9H13.5L15.4 11.4H20.6L22.5 9H30.3C31.52 9 32.5 9.98 32.5 11.2V14.2C32.5 14.75 32.05 15.2 31.5 15.2H4.5C3.95 15.2 3.5 14.75 3.5 14.2V11.2Z"
          animate={{
            fill: isOpen ? '#EA2C34' : '#4A4B50',
          }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
        />
      </motion.g>
    </svg>
  );
};

export const FaqAndFooterSection: React.FC<FaqAndFooterSectionProps> = ({
  onNavigate,
  onOpenCatalog,
  onOpenInfo,
}) => {
  // First FAQ item open by default as requested
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const letters = FOOTER_WORD.split('');

  return (
    <div className="w-full bg-[#FCFCFC]">
      {/* FAQ Section */}
      <section
        id="faq"
        className="mx-auto max-w-[780px] scroll-mt-24 px-5 pb-24 pt-6 sm:px-8 sm:pb-32"
      >
        <div className="text-center">
          <span className="text-[14px] font-medium text-[#6B6B6B]">Ask us</span>
          <h2 className="mt-1.5 text-[36px] font-bold leading-[1.06] tracking-[-0.04em] text-[#0A0A0A] sm:text-[46px]">
            Clear the
            <br />
            confusions.
          </h2>
        </div>

        <div className="mt-9 flex flex-col gap-3.5">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                data-faq-open={isOpen ? 'true' : 'false'}
                className="overflow-hidden rounded-[20px] bg-[#F5F5F7] transition-colors duration-200"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => toggleItem(item.id)}
                  className="flex w-full items-start gap-4 px-5 py-5 text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#0A5CFF] sm:px-6 sm:py-6"
                >
                  <div className="mt-0.5">
                    <AnimatedFaqBoxIcon isOpen={isOpen} />
                  </div>
                  <div className="flex-1 pt-0.5">
                    <span className="block text-[16px] font-semibold leading-snug tracking-[-0.015em] text-[#0A0A0A] sm:text-[17px]">
                      {item.question}
                    </span>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-panel-${item.id}`}
                          key="content"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{
                            duration: 0.28,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <p className="pt-2.5 text-[14.5px] leading-[1.6] text-[#6B6B6B] sm:text-[15px]">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Footer with giant CAPS wordmark, weaving braided white rope, beige & blue caps */}
      <footer className="w-full overflow-x-clip bg-[#FCFCFC] pb-12 pt-8">
        <div className="mx-auto max-w-[1040px] px-5 sm:px-8">
          {/* Interactive animated giant CAPS artwork with rope weaving behind & in front of letters */}
          <div className="relative mx-auto flex h-[170px] w-full max-w-[740px] items-center justify-center sm:h-[240px] md:h-[290px]">
            {/* BACK rope segments (passing BEHIND C and P) */}
            <motion.svg
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              viewBox="0 0 1000 280"
              className="pointer-events-none absolute inset-0 z-10 h-full w-full overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <filter id="ropeBackShadow" x="-10%" y="-20%" width="120%" height="150%">
                  <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#000000" floodOpacity="0.16" />
                </filter>
              </defs>
              {/* Tactile twisted white cotton cord passing behind C and behind P */}
              <g filter="url(#ropeBackShadow)">
                <path
                  d="M -30,192 C 55,260 140,242 205,152 C 258,76 318,74 360,128"
                  fill="none"
                  stroke="#D8DCE3"
                  strokeWidth="28"
                  strokeLinecap="round"
                />
                <path
                  d="M -30,190 C 55,258 140,240 205,150 C 258,74 318,72 360,126"
                  fill="none"
                  stroke="#F7F8FA"
                  strokeWidth="23"
                  strokeLinecap="round"
                />
                <path
                  d="M -30,192 C 55,260 140,242 205,152 C 258,76 318,74 360,128"
                  fill="none"
                  stroke="#C4C9D2"
                  strokeWidth="24"
                  strokeDasharray="3 11"
                  strokeLinecap="butt"
                  strokeOpacity="0.65"
                />
                <path
                  d="M -30,187 C 55,255 140,237 205,147 C 258,71 318,69 360,123"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeOpacity="0.88"
                />

                <path
                  d="M 520,224 C 585,226 640,164 685,118 C 728,74 778,76 825,134"
                  fill="none"
                  stroke="#D8DCE3"
                  strokeWidth="28"
                  strokeLinecap="round"
                />
                <path
                  d="M 520,222 C 585,224 640,162 685,116 C 728,72 778,74 825,132"
                  fill="none"
                  stroke="#F7F8FA"
                  strokeWidth="23"
                  strokeLinecap="round"
                />
                <path
                  d="M 520,224 C 585,226 640,164 685,118 C 728,74 778,76 825,134"
                  fill="none"
                  stroke="#C4C9D2"
                  strokeWidth="24"
                  strokeDasharray="3 11"
                  strokeLinecap="butt"
                  strokeOpacity="0.65"
                />
                <path
                  d="M 520,219 C 585,221 640,159 685,113 C 728,69 778,71 825,129"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeOpacity="0.88"
                />
              </g>
            </motion.svg>

            {/* Giant black letters C A P S rising into place */}
            <div className="relative z-20 flex select-none items-end justify-center gap-[0.04em]">
              {letters.map((char, idx) => (
                <motion.span
                  key={`${char}-${idx}`}
                  initial={{ opacity: 0, y: 42 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="font-display text-[26vw] leading-[0.82] tracking-[-0.02em] text-[#0A0A0A] sm:text-[185px] md:text-[224px]"
                >
                  {char}
                </motion.span>
              ))}
            </div>

            {/* FRONT rope segments (weaving IN FRONT OF A and S) */}
            <motion.svg
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              viewBox="0 0 1000 280"
              className="pointer-events-none absolute inset-0 z-30 h-full w-full overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <filter id="ropeFrontShadow" x="-10%" y="-20%" width="120%" height="150%">
                  <feDropShadow dx="0" dy="8" stdDeviation="5" floodColor="#000000" floodOpacity="0.22" />
                </filter>
              </defs>
              <g filter="url(#ropeFrontShadow)">
                {/* Crossing IN FRONT OF A downward */}
                <path
                  d="M 332,102 C 385,156 425,222 528,224"
                  fill="none"
                  stroke="#D8DCE3"
                  strokeWidth="28"
                  strokeLinecap="round"
                />
                <path
                  d="M 332,100 C 385,154 425,220 528,222"
                  fill="none"
                  stroke="#F7F8FA"
                  strokeWidth="23"
                  strokeLinecap="round"
                />
                <path
                  d="M 332,102 C 385,156 425,222 528,224"
                  fill="none"
                  stroke="#BFC4CE"
                  strokeWidth="24"
                  strokeDasharray="3 11"
                  strokeLinecap="butt"
                  strokeOpacity="0.68"
                />
                <path
                  d="M 332,97 C 385,151 425,217 528,219"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeOpacity="0.9"
                />

                {/* Crossing IN FRONT OF S to right edge */}
                <path
                  d="M 796,108 C 858,162 918,226 1030,192"
                  fill="none"
                  stroke="#D8DCE3"
                  strokeWidth="28"
                  strokeLinecap="round"
                />
                <path
                  d="M 796,106 C 858,160 918,224 1030,190"
                  fill="none"
                  stroke="#F7F8FA"
                  strokeWidth="23"
                  strokeLinecap="round"
                />
                <path
                  d="M 796,108 C 858,162 918,226 1030,192"
                  fill="none"
                  stroke="#BFC4CE"
                  strokeWidth="24"
                  strokeDasharray="3 11"
                  strokeLinecap="butt"
                  strokeOpacity="0.68"
                />
                <path
                  d="M 796,103 C 858,157 918,221 1030,187"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeOpacity="0.9"
                />
              </g>
            </motion.svg>

            {/* Beige cap resting tilted on the first letter (C) */}
            <motion.img
              src="/assets/cap-sand.png"
              alt="Beige sand cap resting on the letter C"
              referrerPolicy="no-referrer"
              initial={{ opacity: 0, y: 32, rotate: -26 }}
              whileInView={{ opacity: 1, y: 0, rotate: -18 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.6, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none absolute -top-2 left-[4%] z-40 w-[86px] object-contain drop-shadow-[0_10px_14px_rgba(10,10,10,0.22)] sm:left-[7%] sm:top-0 sm:w-[126px] md:left-[6%] md:w-[146px]"
            />

            {/* Light sky-blue cap resting tilted on the last letter (S) */}
            <motion.img
              src="/assets/cap-sky.png"
              alt="Sky blue cap resting on the letter S"
              referrerPolicy="no-referrer"
              initial={{ opacity: 0, y: 36, rotate: 22 }}
              whileInView={{ opacity: 1, y: 0, rotate: 14 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.6, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none absolute bottom-0 right-[4%] z-40 w-[96px] object-contain drop-shadow-[0_12px_16px_rgba(10,10,10,0.22)] sm:bottom-1 sm:right-[7%] sm:w-[144px] md:right-[6%] md:w-[168px]"
            />
          </div>

          {/* Brand wordmark + Stacked mobile / 3-column desktop footer links */}
          <div className="mt-12 grid grid-cols-1 gap-10 md:mt-16 md:grid-cols-4 md:gap-8">
            <div>
              <span className="text-[16px] font-extrabold tracking-[0.02em] text-[#0A0A0A]">
                {BRAND_NAME}
              </span>
            </div>

            <div>
              <h3 className="text-[14px] font-bold text-[#0A0A0A]">Support</h3>
              <ul className="mt-3.5 space-y-2.5 text-[14px] text-[#6B6B6B]">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInfo('shipping')}
                    className="transition-colors hover:text-[#0A0A0A]"
                  >
                    Shipping
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInfo('returns')}
                    className="transition-colors hover:text-[#0A0A0A]"
                  >
                    Return &amp; Exchange
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInfo('contact')}
                    className="transition-colors hover:text-[#0A0A0A]"
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[14px] font-bold text-[#0A0A0A]">Site</h3>
              <ul className="mt-3.5 space-y-2.5 text-[14px] text-[#6B6B6B]">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('hero')}
                    className="transition-colors hover:text-[#0A0A0A]"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenCatalog}
                    className="transition-colors hover:text-[#0A0A0A]"
                  >
                    Products
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('approach')}
                    className="transition-colors hover:text-[#0A0A0A]"
                  >
                    About
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[14px] font-bold text-[#0A0A0A]">Follow</h3>
              <ul className="mt-3.5 space-y-2.5 text-[14px] text-[#6B6B6B]">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInfo('contact')}
                    className="transition-colors hover:text-[#0A0A0A]"
                  >
                    Instagram
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInfo('contact')}
                    className="transition-colors hover:text-[#0A0A0A]"
                  >
                    WhatsApp
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInfo('contact')}
                    className="transition-colors hover:text-[#0A0A0A]"
                  >
                    TikTok
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Thin hairline divider + Legal copyright bar */}
          <div className="mt-14 border-t border-black/[0.08] pt-6">
            <div className="flex flex-col gap-3 text-[13px] text-[#6B6B6B] sm:flex-row sm:items-center sm:justify-between">
              <p>© 2026 {BRAND_NAME}. All Rights Reserved</p>
              <div className="flex items-center gap-5">
                <button
                  type="button"
                  onClick={() => onOpenInfo('terms')}
                  className="transition-colors hover:text-[#0A0A0A]"
                >
                  Terms
                </button>
                <button
                  type="button"
                  onClick={() => onOpenInfo('privacy')}
                  className="transition-colors hover:text-[#0A0A0A]"
                >
                  Privacy Policy
                </button>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
