import React from 'react';
import { HeroThemeId } from '../data/catalog';

interface RapMotionGraphicsProps {
  themeId: HeroThemeId;
  isDark: boolean;
}

/**
 * Upper-hero Egyptian rap & streetwear motion graphics:
 * - Authentic sculpted Key of Life (Ankh / مفتاح الحياة) emblems
 * - Rotating turntable / orbital sound-ring tracks
 * - Live pulsing 808 bass equalizer bars
 * - Chrome streetwear 4-point starbursts, street crown, lightning bolt & Cuban chain links
 * All animations are pure CSS transform/opacity for 60fps performance and respect prefers-reduced-motion.
 */
export const RapMotionGraphics: React.FC<RapMotionGraphicsProps> = ({
  themeId,
  isDark,
}) => {
  // Metallic palette calibrated per theme so motion graphics pop cleanly without visual clutter
  const ankhStroke = isDark
    ? '#F3D27A'
    : themeId === 'sky'
      ? '#3E7EB2'
      : '#8F6F42';
  const ankhFill = isDark
    ? 'rgba(243, 210, 122, 0.14)'
    : themeId === 'sky'
      ? 'rgba(72, 138, 192, 0.11)'
      : 'rgba(143, 111, 66, 0.12)';
  const chromeStroke = isDark
    ? 'rgba(238, 238, 245, 0.42)'
    : themeId === 'sky'
      ? 'rgba(54, 110, 158, 0.34)'
      : 'rgba(110, 86, 52, 0.34)';
  const subtleStroke = isDark
    ? 'rgba(255, 255, 255, 0.18)'
    : themeId === 'sky'
      ? 'rgba(54, 110, 158, 0.2)'
      : 'rgba(110, 86, 52, 0.22)';
  const accentFill = isDark
    ? '#E8C568'
    : themeId === 'sky'
      ? '#4A8BC0'
      : '#9A7848';

  return (
    <div
      aria-hidden="true"
      data-testid="rap-motion-graphics"
      className="pointer-events-none absolute inset-x-0 top-0 z-[5] mx-auto h-[520px] w-full max-w-[1360px] overflow-hidden select-none"
    >
      {/* 1. UPPER-LEFT HERO ANKH (مفتاح الحياة) + ORBITAL VINYL RING */}
      <div className="absolute left-[3%] top-[68px] sm:left-[6%] sm:top-[84px] md:left-[8%] lg:left-[10%]">
        <div className="relative h-[68px] w-[68px] sm:h-[188px] sm:w-[188px] md:h-[214px] md:w-[214px]">
          {/* Slowly spinning orbital vinyl / sound ring */}
          <svg
            viewBox="0 0 200 200"
            className="animate-vinyl-spin absolute inset-0 h-full w-full transition-colors duration-500"
            fill="none"
          >
            <circle
              cx="100"
              cy="100"
              r="86"
              stroke={subtleStroke}
              strokeWidth="1.25"
              strokeDasharray="6 9"
            />
            <circle
              cx="100"
              cy="100"
              r="70"
              stroke={chromeStroke}
              strokeWidth="1"
              strokeDasharray="28 16 6 16"
            />
            {/* Orbital tick marks */}
            <circle cx="100" cy="14" r="2.6" fill={accentFill} opacity="0.85" />
            <circle cx="186" cy="100" r="2" fill={chromeStroke} />
            <circle cx="100" cy="186" r="2.6" fill={accentFill} opacity="0.7" />
          </svg>

          {/* Sculpted Key of Life (Ankh) floating smoothly */}
          <div className="animate-ankh-float absolute inset-0 flex items-center justify-center">
            <svg
              viewBox="0 0 120 176"
              className="h-[44px] w-[30px] sm:h-[126px] sm:w-[88px] md:h-[144px] md:w-[100px] transition-colors duration-500"
              fill="none"
            >
              {/* Outer Ankh Silhouette */}
              <path
                d="M60 12C43 12 31 27 31 46C31 64 46 79 54 87H22V101H53L49 164H71L67 101H98V87H66C74 79 89 64 89 46C89 27 77 12 60 12Z"
                fill={ankhFill}
                stroke={ankhStroke}
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
              {/* Inner teardrop loop cutout */}
              <path
                d="M60 25C50 25 43 34 43 46C43 58 53 70 60 77C67 70 77 58 77 46C77 34 70 25 60 25Z"
                stroke={ankhStroke}
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              {/* Center collar knot + inner engraved spine */}
              <rect
                x="51"
                y="87"
                width="18"
                height="14"
                rx="2"
                stroke={ankhStroke}
                strokeWidth="2"
              />
              <line
                x1="60"
                y1="104"
                x2="60"
                y2="154"
                stroke={ankhStroke}
                strokeWidth="1.8"
                strokeLinecap="round"
                opacity="0.78"
              />
              <line
                x1="28"
                y1="94"
                x2="47"
                y2="94"
                stroke={ankhStroke}
                strokeWidth="1.5"
                strokeLinecap="round"
                opacity="0.7"
              />
              <line
                x1="73"
                y1="94"
                x2="92"
                y2="94"
                stroke={ankhStroke}
                strokeWidth="1.5"
                strokeLinecap="round"
                opacity="0.7"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* 2. UPPER-RIGHT RAP CLUSTER: SECOND ANKH + STREET CROWN + COUNTER-SPINNING SOUND TRACK */}
      <div className="absolute right-[3%] top-[68px] sm:right-[6%] sm:top-[88px] md:right-[8%] lg:right-[10%]">
        <div className="relative h-[68px] w-[68px] sm:h-[184px] sm:w-[184px] md:h-[210px] md:w-[210px]">
          {/* Counter-rotating vinyl groove rings */}
          <svg
            viewBox="0 0 200 200"
            className="animate-vinyl-spin-reverse absolute inset-0 h-full w-full transition-colors duration-500"
            fill="none"
          >
            <circle
              cx="100"
              cy="100"
              r="84"
              stroke={subtleStroke}
              strokeWidth="1.2"
              strokeDasharray="18 10 4 10"
            />
            <circle
              cx="100"
              cy="100"
              r="62"
              stroke={chromeStroke}
              strokeWidth="1"
              strokeDasharray="3 8"
            />
            <path
              d="M100 10 L103 20 L100 24 L97 20 Z"
              fill={accentFill}
              opacity="0.85"
            />
          </svg>

          {/* Tilted twin Key of Life + floating streetwear crown above */}
          <div className="animate-ankh-float-alt absolute inset-0 flex flex-col items-center justify-center">
            {/* Street Rap Crown */}
            <svg
              viewBox="0 0 64 34"
              className="mb-0.5 h-[11px] w-[20px] sm:mb-1 sm:h-[22px] sm:w-[40px] transition-colors duration-500"
              fill="none"
            >
              <path
                d="M6 28L12 10L24 20L32 6L40 20L52 10L58 28H6Z"
                fill={ankhFill}
                stroke={chromeStroke}
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              <circle cx="32" cy="4.5" r="2.2" fill={accentFill} />
              <circle cx="11.5" cy="8.5" r="1.8" fill={accentFill} />
              <circle cx="52.5" cy="8.5" r="1.8" fill={accentFill} />
            </svg>

            {/* Secondary Key of Life (Ankh) */}
            <svg
              viewBox="0 0 120 176"
              className="h-[34px] w-[24px] sm:h-[98px] sm:w-[68px] md:h-[112px] md:w-[78px] transition-colors duration-500"
              fill="none"
            >
              <path
                d="M60 14C44 14 33 28 33 46C33 63 47 78 55 86H25V99H54L50 160H70L66 99H95V86H65C73 78 87 63 87 46C87 28 76 14 60 14Z"
                fill={ankhFill}
                stroke={ankhStroke}
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
              <path
                d="M60 27C51 27 45 35 45 46C45 57 53 68 60 75C67 68 75 57 75 46C75 35 69 27 60 27Z"
                stroke={ankhStroke}
                strokeWidth="2.2"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* 3. MID-LEFT 808 BASS EQUALIZER + CUBAN CHAIN LINK MOTIF */}
      <div className="absolute left-[4%] top-[248px] flex flex-col items-start gap-4 sm:left-[7%] sm:top-[288px] md:left-[10%] lg:left-[13%]">
        {/* Live pulsing 808 audio equalizer */}
        <div className="flex h-[34px] items-end gap-[4px] sm:h-[42px] sm:gap-[5px]">
          <span
            className="animate-eq-1 block h-full w-[3.5px] rounded-full transition-colors duration-500"
            style={{ backgroundColor: accentFill, opacity: 0.78 }}
          />
          <span
            className="animate-eq-2 block h-full w-[3.5px] rounded-full transition-colors duration-500"
            style={{ backgroundColor: chromeStroke }}
          />
          <span
            className="animate-eq-3 block h-full w-[3.5px] rounded-full transition-colors duration-500"
            style={{ backgroundColor: accentFill, opacity: 0.9 }}
          />
          <span
            className="animate-eq-2 block h-full w-[3.5px] rounded-full transition-colors duration-500"
            style={{ backgroundColor: chromeStroke }}
          />
          <span
            className="animate-eq-1 block h-full w-[3.5px] rounded-full transition-colors duration-500"
            style={{ backgroundColor: accentFill, opacity: 0.7 }}
          />
        </div>

        {/* Interlocking Cuban Street Chain Links */}
        <svg
          viewBox="0 0 110 42"
          className="animate-rap-drift hidden h-[28px] w-[76px] sm:block md:h-[32px] md:w-[88px]"
          fill="none"
        >
          <rect
            x="4"
            y="10"
            width="36"
            height="22"
            rx="11"
            stroke={chromeStroke}
            strokeWidth="3"
          />
          <rect
            x="34"
            y="10"
            width="36"
            height="22"
            rx="11"
            stroke={ankhStroke}
            strokeWidth="3"
            opacity="0.8"
          />
          <rect
            x="64"
            y="10"
            width="36"
            height="22"
            rx="11"
            stroke={chromeStroke}
            strokeWidth="3"
          />
        </svg>
      </div>

      {/* 4. MID-RIGHT STREET LIGHTNING BOLT + PYRAMID EYE + 808 BARS */}
      <div className="absolute right-[4%] top-[236px] flex flex-col items-end gap-4 sm:right-[7%] sm:top-[288px] md:right-[10%] lg:right-[13%]">
        {/* Crisp Street Lightning Bolt */}
        <svg
          viewBox="0 0 44 64"
          className="animate-rap-drift h-[36px] w-[26px] sm:h-[48px] sm:w-[34px]"
          fill="none"
        >
          <path
            d="M26 4L6 34H20L15 60L38 28H23L26 4Z"
            fill={ankhFill}
            stroke={ankhStroke}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
        </svg>

        {/* Egyptian Pyramid & Sound-Wave Glyph */}
        <svg
          viewBox="0 0 92 52"
          className="hidden h-[34px] w-[62px] sm:block md:h-[40px] md:w-[74px]"
          fill="none"
        >
          <path
            d="M46 5L84 47H8L46 5Z"
            stroke={chromeStroke}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M32 31C36 25 56 25 60 31C56 37 36 37 32 31Z"
            stroke={ankhStroke}
            strokeWidth="2"
          />
          <circle cx="46" cy="31" r="3" fill={accentFill} />
        </svg>
      </div>

      {/* 5. CHROME 4-POINT Y2K / TRAP STARBURSTS FLOATING AROUND UPPER STAGE */}
      <svg
        viewBox="0 0 36 36"
        className="animate-rap-star absolute left-[24%] top-[102px] h-[18px] w-[18px] sm:left-[26%] sm:top-[116px] sm:h-[24px] sm:w-[24px]"
        fill="none"
      >
        <path
          d="M18 1L21.5 14.5L35 18L21.5 21.5L18 35L14.5 21.5L1 18L14.5 14.5L18 1Z"
          fill={accentFill}
        />
      </svg>

      <svg
        viewBox="0 0 36 36"
        className="animate-rap-star absolute right-[23%] top-[108px] h-[16px] w-[16px] sm:right-[26%] sm:top-[122px] sm:h-[22px] sm:w-[22px]"
        style={{ animationDelay: '1.1s' }}
        fill="none"
      >
        <path
          d="M18 1L21.5 14.5L35 18L21.5 21.5L18 35L14.5 21.5L1 18L14.5 14.5L18 1Z"
          fill={chromeStroke}
        />
      </svg>

      <svg
        viewBox="0 0 36 36"
        className="animate-rap-star absolute left-[18%] top-[340px] hidden h-[20px] w-[20px] sm:block"
        style={{ animationDelay: '0.6s' }}
        fill="none"
      >
        <path
          d="M18 1L21.5 14.5L35 18L21.5 21.5L18 35L14.5 21.5L1 18L14.5 14.5L18 1Z"
          fill={chromeStroke}
        />
      </svg>

      <svg
        viewBox="0 0 36 36"
        className="animate-rap-star absolute right-[18%] top-[348px] hidden h-[18px] w-[18px] sm:block"
        style={{ animationDelay: '1.8s' }}
        fill="none"
      >
        <path
          d="M18 1L21.5 14.5L35 18L21.5 21.5L18 35L14.5 21.5L1 18L14.5 14.5L18 1Z"
          fill={accentFill}
        />
      </svg>
    </div>
  );
};
