import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  GALLERY_ROW_ONE,
  GALLERY_ROW_TWO,
  GalleryPhoto,
  SECTION_COPY,
} from '../data/kataragamaData';
import { getLocalizedText, getWrappedIndex, Language } from '../utils/sanctuaryLogic';
import { SafeImage } from './SafeImage';

interface PhotoGallerySectionProps {
  lang: Language;
}

const ALL_GALLERY_PHOTOS: GalleryPhoto[] = [...GALLERY_ROW_ONE, ...GALLERY_ROW_TWO];

export function PhotoGallerySection({ lang }: PhotoGallerySectionProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const openPhoto = (id: string) => {
    const idx = ALL_GALLERY_PHOTOS.findIndex((p) => p.id === id);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : getWrappedIndex(prev, 1, ALL_GALLERY_PHOTOS.length)
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : getWrappedIndex(prev, -1, ALL_GALLERY_PHOTOS.length)
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex]);

  const handleTouchStart = (event: React.TouchEvent) => {
    touchStartXRef.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent) => {
    const startX = touchStartXRef.current;
    const endX = event.changedTouches[0]?.clientX;
    touchStartXRef.current = null;
    if (startX === null || endX === undefined) return;
    const delta = endX - startX;
    if (Math.abs(delta) > 45) {
      setLightboxIndex((prev) =>
        prev === null
          ? null
          : getWrappedIndex(prev, delta < 0 ? 1 : -1, ALL_GALLERY_PHOTOS.length)
      );
    }
  };

  const activePhoto = lightboxIndex !== null ? ALL_GALLERY_PHOTOS[lightboxIndex] : null;

  const renderTile = (photo: GalleryPhoto, duplicateKey: string) => (
    <button
      key={duplicateKey}
      type="button"
      onClick={() => openPhoto(photo.id)}
      className="group relative mr-4 h-[230px] w-[320px] shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1017] text-left transition-transform duration-300 ease-out hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37] cursor-pointer sm:mr-5 sm:h-[260px] sm:w-[390px] lg:h-[290px] lg:w-[440px]"
    >
      <SafeImage
        src={photo.src}
        alt={getLocalizedText(photo.alt, lang)}
        objectPosition={photo.objectPosition}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#06070a]/88 via-transparent to-transparent opacity-90 transition-opacity group-hover:opacity-100"
      />
      <div className="absolute right-0 bottom-0 left-0 p-4 sm:p-5">
        <p className="text-[11px] tracking-[0.14em] text-[#e8c766] uppercase">
          {getLocalizedText(photo.location, lang)}
        </p>
        <p className="font-display-lang mt-1 text-base font-semibold text-[#f8f6f2] sm:text-lg">
          {getLocalizedText(photo.title, lang)}
        </p>
      </div>
    </button>
  );

  return (
    <section id="gallery" className="relative w-full overflow-hidden py-20 lg:py-28">
      <div className="mx-auto mb-12 flex max-w-[1440px] flex-col justify-between gap-6 px-4 sm:px-8 lg:flex-row lg:items-end lg:px-12">
        <div className="max-w-2xl">
          <p className="mb-3 text-xs font-medium tracking-[0.2em] text-[#d4af37] uppercase">
            {getLocalizedText(SECTION_COPY.gallery.eyebrow, lang)}
          </p>
          <h2 className="font-display-lang text-balance text-3xl font-semibold tracking-tight text-[#f8f6f2] sm:text-4xl lg:text-5xl">
            {getLocalizedText(SECTION_COPY.gallery.title, lang)}
          </h2>
        </div>
        <div className="max-w-md text-sm text-[#e7dfd2]/75">
          <p>{getLocalizedText(SECTION_COPY.gallery.description, lang)}</p>
          <p className="mt-2 text-xs text-[#d4af37]/85">
            {getLocalizedText(SECTION_COPY.gallery.pauseHint, lang)}
          </p>
        </div>
      </div>

      {/* Dual Opposing-Direction Infinite Horizontal Gallery Tracks */}
      <div className="gallery-marquee-wrap space-y-5 overflow-hidden">
        <div className="gallery-track-left">
          {GALLERY_ROW_ONE.map((photo) => renderTile(photo, `r1a-${photo.id}`))}
          {GALLERY_ROW_ONE.map((photo) => renderTile(photo, `r1b-${photo.id}`))}
        </div>
        <div className="gallery-track-right">
          {GALLERY_ROW_TWO.map((photo) => renderTile(photo, `r2a-${photo.id}`))}
          {GALLERY_ROW_TWO.map((photo) => renderTile(photo, `r2b-${photo.id}`))}
        </div>
      </div>

      {/* Fullscreen Lightbox Viewer */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={getLocalizedText(activePhoto.title, lang)}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#040508]/94 p-4 backdrop-blur-xl sm:p-8"
          onClick={() => setLightboxIndex(null)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label={lang === 'si' ? 'ගැලරිය වසන්න' : 'Close fullscreen gallery'}
            className="absolute top-5 right-5 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/18 bg-white/10 text-[#f8f6f2] transition-colors hover:border-[#d4af37] hover:text-[#e8c766] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setLightboxIndex(getWrappedIndex(lightboxIndex, -1, ALL_GALLERY_PHOTOS.length));
            }}
            aria-label={lang === 'si' ? 'පෙර ඡායාරූපය' : 'Previous photograph'}
            className="absolute left-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#06070a]/70 text-[#f8f6f2] transition-colors hover:border-[#d4af37] sm:left-6 cursor-pointer"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <div
            className="relative flex max-h-[86vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/12 bg-[#090b10]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative flex max-h-[68vh] items-center justify-center overflow-hidden bg-black">
              <SafeImage
                src={activePhoto.src}
                alt={getLocalizedText(activePhoto.alt, lang)}
                objectPosition={activePhoto.objectPosition}
                className="max-h-[68vh] w-full object-contain"
              />
            </div>
            <div className="flex flex-col justify-between gap-2 p-5 sm:flex-row sm:items-center sm:p-6">
              <div>
                <p className="text-xs tracking-[0.16em] text-[#d4af37] uppercase">
                  {getLocalizedText(activePhoto.location, lang)}
                </p>
                <h3 className="font-display-lang mt-1 text-xl font-semibold text-[#f8f6f2]">
                  {getLocalizedText(activePhoto.title, lang)}
                </h3>
                <p className="mt-1 text-sm text-[#e7dfd2]/78">
                  {getLocalizedText(activePhoto.caption, lang)}
                </p>
              </div>
              <span className="font-mono tabular-nums text-xs text-[#e7dfd2]/65 whitespace-nowrap shrink-0">
                {lightboxIndex + 1} / {ALL_GALLERY_PHOTOS.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setLightboxIndex(getWrappedIndex(lightboxIndex, 1, ALL_GALLERY_PHOTOS.length));
            }}
            aria-label={lang === 'si' ? 'ඊළඟ ඡායාරූපය' : 'Next photograph'}
            className="absolute right-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#06070a]/70 text-[#f8f6f2] transition-colors hover:border-[#d4af37] sm:right-6 cursor-pointer"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </section>
  );
}
