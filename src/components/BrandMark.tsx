import React from 'react';

interface BrandMarkProps {
  variant?: 'dark' | 'light';
  compact?: boolean;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ variant = 'dark', compact = false }) => {
  const titleColor = variant === 'light' ? 'text-[#F5F0E7]' : 'text-[#20372F]';
  const subColor = variant === 'light' ? 'text-[#E9DFCE]/80' : 'text-[#87917A]';
  const strokeMain = variant === 'light' ? '#F5F0E7' : '#20372F';

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <svg
        width={compact ? 30 : 36}
        height={compact ? 30 : 36}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Minimal architectural nook arch & Himalayan ridge emblem */}
        <rect
          x="1.5"
          y="1.5"
          width="37"
          height="37"
          rx="3"
          stroke={strokeMain}
          strokeOpacity="0.28"
          strokeWidth="1.25"
        />
        <path
          d="M8 29L17.5 15.5L23 23L26.5 18.5L32 29"
          stroke="#B8734E"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M11 29H29"
          stroke={strokeMain}
          strokeOpacity="0.7"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif font-semibold tracking-[0.14em] uppercase ${
            compact ? 'text-lg' : 'text-xl sm:text-[1.35rem]'
          } ${titleColor}`}
        >
          COZY NOOK
        </span>
        <span
          className={`mt-1 font-sans text-[10px] font-medium tracking-[0.26em] uppercase ${subColor}`}
        >
          BISTRO · SHIMLA
        </span>
      </span>
    </span>
  );
};
