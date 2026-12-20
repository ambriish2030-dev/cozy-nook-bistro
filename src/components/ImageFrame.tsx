import React from 'react';

interface ImageFrameProps {
  src: string;
  alt: string;
  aspect?: '16:9' | '4:3';
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
  caption?: string;
}

export const ImageFrame: React.FC<ImageFrameProps> = ({
  src,
  alt,
  aspect = '4:3',
  width,
  height,
  priority = false,
  className = '',
  caption,
}) => {
  const ratioClass = aspect === '16:9' ? 'aspect-video' : 'aspect-[4/3]';

  return (
    <figure className={`group overflow-hidden ${className}`}>
      <div
        className={`relative w-full overflow-hidden rounded-sm border border-[#D8CCBA]/70 bg-[#E9DFCE] ${ratioClass}`}
      >
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
      </div>
      {caption && (
        <figcaption className="mt-2 text-xs leading-relaxed text-[#252522]/70">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
