import React from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  as?: 'h1' | 'h2';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'light',
  as = 'h2',
}) => {
  const alignment = align === 'center' ? 'mx-auto text-center max-w-2xl' : 'max-w-2xl';
  const titleColor = theme === 'dark' ? 'text-[#F5F0E7]' : 'text-[#20372F]';
  const descColor = theme === 'dark' ? 'text-[#E9DFCE]/85' : 'text-[#252522]/80';
  const HeadingTag = as;
  const sizeClass =
    as === 'h1'
      ? 'text-4xl sm:text-5xl lg:text-[3.1rem]'
      : 'text-3xl sm:text-4xl lg:text-[2.65rem]';

  return (
    <div className={alignment}>
      {eyebrow && (
        <p className="font-sans text-xs font-semibold tracking-[0.22em] text-[#B8734E] uppercase">
          {eyebrow}
        </p>
      )}
      <HeadingTag
        className={`mt-2.5 font-serif font-semibold leading-[1.12] tracking-tight ${sizeClass} ${titleColor}`}
      >
        {title}
      </HeadingTag>
      {description && (
        <p className={`mt-3.5 text-base leading-relaxed sm:text-[1.05rem] ${descColor}`}>
          {description}
        </p>
      )}
    </div>
  );
};
