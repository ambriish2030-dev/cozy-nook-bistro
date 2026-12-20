import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SectionHeading } from '../components/SectionHeading';
import { DisclosureNotice } from '../components/DisclosureNotice';
import { BUSINESS } from '../data/business';
import {
  GALLERY_CATEGORIES,
  GALLERY_IMAGES,
  type GalleryCategory,
  type GalleryImage,
} from '../data/gallery';

export const GalleryPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredImages = useMemo(
    () =>
      activeCategory === 'All'
        ? GALLERY_IMAGES
        : GALLERY_IMAGES.filter((img) => img.category === activeCategory),
    [activeCategory]
  );

  // Separate widescreen (16:9) scenes and 4:3 culinary plates so rows stay visually aligned
  const wideImages = useMemo(
    () => filteredImages.filter((img) => img.aspect === '16:9'),
    [filteredImages]
  );
  const standardImages = useMemo(
    () => filteredImages.filter((img) => img.aspect === '4:3'),
    [filteredImages]
  );

  const orderedForLightbox = useMemo(
    () => [...wideImages, ...standardImages],
    [wideImages, standardImages]
  );

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + orderedForLightbox.length) % orderedForLightbox.length
    );
  }, [orderedForLightbox.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % orderedForLightbox.length
    );
  }, [orderedForLightbox.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = lightboxIndex !== null ? orderedForLightbox[lightboxIndex] : null;

  const renderCard = (image: GalleryImage) => {
    const idx = orderedForLightbox.findIndex((item) => item.id === image.id);
    return (
      <article
        key={image.id}
        className="flex flex-col overflow-hidden rounded-sm border border-[#D8CCBA] bg-white"
      >
        <button
          type="button"
          onClick={() => setLightboxIndex(idx)}
          className="group relative w-full overflow-hidden bg-[#E9DFCE] text-left"
          aria-label={`Open full view of ${image.title}`}
        >
          <div className={image.aspect === '16:9' ? 'aspect-video w-full' : 'aspect-[4/3] w-full'}>
            <img
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
          <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-sm bg-[#20372F]/85 px-2.5 py-1 text-[11px] font-medium text-[#F5F0E7] opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
            <Maximize2 className="h-3 w-3" aria-hidden="true" />
            Inspect
          </span>
        </button>

        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#B8734E] uppercase">
              {image.category}
            </p>
            <h2 className="mt-1.5 font-serif text-xl font-semibold text-[#20372F]">
              {image.title}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#252522]/80">
              {image.caption}
            </p>
          </div>
          <p className="mt-4 border-t border-[#E9DFCE] pt-3 text-[11px] text-[#87917A]">
            AI-generated illustration · {image.aspect} composition
          </p>
        </div>
      </article>
    );
  };

  return (
    <>
      <PageMeta
        title="Visual Gallery — Cozy Nook Bistro (CNB) · New Shimla"
        description="Explore all 12 AI-generated culinary and bistro ambience illustrations for the Cozy Nook Bistro independent portfolio concept."
      />

      {/* Header Band */}
      <section className="border-b border-[#D8CCBA] bg-[#E9DFCE] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Curated Visuals"
            title="Food & Ambience Gallery"
            description="A visual showcase of North Indian plates, tandoori grills, momos, thukpa, café beverages, desserts, and Himalayan-inspired dining spaces."
          />

          <DisclosureNotice
            className="mt-8"
            title="Mandatory AI-Generated Image Disclosure"
            body={BUSINESS.aiImageDisclosure}
          />
        </div>
      </section>

      {/* Filter & Grid */}
      <section className="bg-[#F5F0E7] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category Filter Buttons */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Gallery Categories">
            {GALLERY_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxIndex(null);
                }}
                className={`rounded-sm px-4 py-2 text-xs font-medium tracking-wide transition-colors sm:text-sm ${
                  activeCategory === category
                    ? 'bg-[#20372F] text-[#F5F0E7]'
                    : 'border border-[#D8CCBA] bg-white text-[#252522] hover:bg-[#E9DFCE]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="mt-10 space-y-12">
            {wideImages.length > 0 && (
              <div>
                <p className="mb-4 font-sans text-xs font-semibold tracking-[0.2em] text-[#87917A] uppercase">
                  Widescreen Editorial &amp; Ambience Views (16:9)
                </p>
                <div
                  className={`grid gap-6 ${
                    wideImages.length === 1
                      ? 'max-w-3xl grid-cols-1'
                      : wideImages.length === 2
                        ? 'grid-cols-1 md:grid-cols-2'
                        : 'grid-cols-1 md:grid-cols-3'
                  }`}
                >
                  {wideImages.map(renderCard)}
                </div>
              </div>
            )}

            {standardImages.length > 0 && (
              <div>
                {wideImages.length > 0 && (
                  <p className="mb-4 font-sans text-xs font-semibold tracking-[0.2em] text-[#87917A] uppercase">
                    Culinary Close-Ups (4:3)
                  </p>
                )}
                <div
                  className={`grid gap-6 sm:grid-cols-2 ${
                    standardImages.length === 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'
                  }`}
                >
                  {standardImages.map(renderCard)}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Accessible Lightbox Modal */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#172923]/95 p-4"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-sm border border-[#E9DFCE]/20 bg-[#20372F] text-[#F5F0E7]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E9DFCE]/15 px-5 py-3.5">
              <div>
                <p className="text-[11px] tracking-[0.18em] text-[#B8734E] uppercase">
                  {activePhoto.category} · Illustrative AI Visual
                </p>
                <h3 className="font-serif text-xl font-semibold text-[#F5F0E7]">
                  {activePhoto.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close gallery lightbox"
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#E9DFCE]/25 text-[#F5F0E7] transition-colors hover:bg-[#172923]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative bg-[#172923]">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                width={activePhoto.width}
                height={activePhoto.height}
                className="mx-auto max-h-[70vh] w-auto object-contain"
              />
            </div>

            <div className="flex flex-col justify-between gap-4 border-t border-[#E9DFCE]/15 px-5 py-4 sm:flex-row sm:items-center">
              <p className="text-sm text-[#E9DFCE]/85">{activePhoto.caption}</p>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous image"
                  className="inline-flex items-center gap-1 rounded-sm border border-[#E9DFCE]/25 px-3 py-1.5 text-xs font-medium text-[#F5F0E7] hover:bg-[#172923]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  Prev
                </button>
                <span className="px-1 text-xs text-[#E9DFCE]/70">
                  {(lightboxIndex ?? 0) + 1} / {orderedForLightbox.length}
                </span>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next image"
                  className="inline-flex items-center gap-1 rounded-sm border border-[#E9DFCE]/25 px-3 py-1.5 text-xs font-medium text-[#F5F0E7] hover:bg-[#172923]"
                >
                  Next
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
