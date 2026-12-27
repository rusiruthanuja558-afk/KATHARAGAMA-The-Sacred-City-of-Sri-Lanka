import { useEffect, useState } from 'react';
import { ArrowUpRight, Compass, MapPin, X } from 'lucide-react';
import { SACRED_PLACES, SacredPlace, SECTION_COPY } from '../data/kataragamaData';
import {
  filterPlacesByCategory,
  getLocalizedText,
  Language,
  PlaceCategory,
} from '../utils/sanctuaryLogic';
import { SafeImage } from './SafeImage';
import { SiteArtPlate } from './SiteArtPlate';

interface SacredPlacesSectionProps {
  lang: Language;
  onLocateOnMap: (mapTargetId: string) => void;
}

function TiltDestinationCard({
  place,
  lang,
  onOpen,
  featured,
}: {
  place: SacredPlace;
  lang: Language;
  onOpen: (place: SacredPlace) => void;
  featured: boolean;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const py = (event.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    setTilt({ rx: -py * 5.5, ry: px * 5.5 });
  };

  const resetTilt = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <button
      type="button"
      onClick={() => onOpen(place)}
      onPointerMove={handleMove}
      onPointerLeave={resetTilt}
      style={{
        transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transformStyle: 'preserve-3d',
      }}
      className={`group glass-panel relative flex flex-col overflow-hidden rounded-3xl text-left transition-all duration-300 ease-out hover:border-[#d4af37]/42 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37] cursor-pointer ${
        featured ? 'md:col-span-2 lg:col-span-2' : 'col-span-1'
      }`}
    >
      <div className={`relative w-full overflow-hidden ${featured ? 'h-64 sm:h-72' : 'h-56 sm:h-60'}`}>
        {place.image ? (
          <SafeImage
            src={place.image}
            alt={getLocalizedText(place.name, lang)}
            objectPosition={place.imagePosition}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <SiteArtPlate
            variant={place.artVariant ?? 'sella'}
            title={getLocalizedText(place.name, lang)}
            className="transition-transform duration-700 ease-out group-hover:scale-105"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#090b10] via-[#090b10]/25 to-transparent"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#e7dfd2]/65">
            <span className="font-mono tabular-nums text-[#d4af37]">{place.order}</span>
            <span aria-hidden="true">·</span>
            <span>{getLocalizedText(place.shortLabel, lang)}</span>
            {place.coordsLabel && (
              <>
                <span aria-hidden="true" className="hidden sm:inline">
                  ·
                </span>
                <span className="hidden font-mono tabular-nums sm:inline">{place.coordsLabel}</span>
              </>
            )}
          </div>

          <h3 className="font-display-lang mt-2.5 text-xl font-semibold text-[#f8f6f2] transition-colors group-hover:text-[#e8c766] sm:text-2xl">
            {getLocalizedText(place.name, lang)}
          </h3>

          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#e7dfd2]/76">
            {getLocalizedText(place.subtitle, lang)}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-4 text-xs font-medium text-[#e8c766]">
          <span>{getLocalizedText(SECTION_COPY.sacredPlaces.openDetail, lang)}</span>
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </div>
      </div>
    </button>
  );
}

export function SacredPlacesSection({ lang, onLocateOnMap }: SacredPlacesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PlaceCategory>('all');
  const [selectedPlace, setSelectedPlace] = useState<SacredPlace | null>(null);

  const visiblePlaces = filterPlacesByCategory(SACRED_PLACES, activeCategory);

  useEffect(() => {
    if (!selectedPlace) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedPlace(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedPlace]);

  return (
    <section
      id="sacred-places"
      className="relative mx-auto max-w-[1440px] px-4 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="mb-3 text-xs font-medium tracking-[0.2em] text-[#d4af37] uppercase">
            {getLocalizedText(SECTION_COPY.sacredPlaces.eyebrow, lang)}
          </p>
          <h2 className="font-display-lang text-balance text-3xl font-semibold tracking-tight text-[#f8f6f2] sm:text-4xl lg:text-5xl">
            {getLocalizedText(SECTION_COPY.sacredPlaces.title, lang)}
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#e7dfd2]/78 sm:text-base">
            {getLocalizedText(SECTION_COPY.sacredPlaces.description, lang)}
          </p>
        </div>

        {/* Interactive Category Filter Control */}
        <div
          role="group"
          aria-label={lang === 'si' ? 'ස්ථාන පෙරහන' : 'Filter sacred places'}
          className="flex flex-wrap items-center gap-1 rounded-2xl border border-white/10 bg-white/[0.04] p-1"
        >
          {SECTION_COPY.sacredPlaces.filters.map((filter) => {
            const active = activeCategory === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveCategory(filter.id)}
                aria-pressed={active}
                className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#d4af37] text-[#06070a]'
                    : 'text-[#e7dfd2]/78 hover:bg-white/[0.08] hover:text-[#f8f6f2]'
                }`}
              >
                {getLocalizedText(filter.label, lang)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Asymmetric 3-Column Bento Grid with 3D Hover Perspective */}
      <div className="perspective-stage grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visiblePlaces.map((place, index) => (
          <TiltDestinationCard
            key={place.id}
            place={place}
            lang={lang}
            onOpen={setSelectedPlace}
            featured={activeCategory === 'all' && (index === 0 || index === 6)}
          />
        ))}
      </div>

      {/* Full Glassmorphic Destination Detail Modal */}
      {selectedPlace && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="place-modal-title"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#040508]/84 p-4 backdrop-blur-lg sm:p-6"
          onClick={() => setSelectedPlace(null)}
        >
          <div
            className="glass-panel relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative h-60 w-full overflow-hidden sm:h-72">
              {selectedPlace.image ? (
                <SafeImage
                  src={selectedPlace.image}
                  alt={getLocalizedText(selectedPlace.name, lang)}
                  objectPosition={selectedPlace.imagePosition}
                  className="h-full w-full object-cover"
                />
              ) : (
                <SiteArtPlate
                  variant={selectedPlace.artVariant ?? 'sella'}
                  title={getLocalizedText(selectedPlace.name, lang)}
                />
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0b0d13] via-[#0b0d13]/30 to-transparent"
              />
              <button
                type="button"
                onClick={() => setSelectedPlace(null)}
                aria-label={lang === 'si' ? 'විස්තර වසන්න' : 'Close destination details'}
                className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/18 bg-[#06070a]/70 text-[#f8f6f2] backdrop-blur-md transition-colors hover:border-[#d4af37] hover:text-[#e8c766] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#e7dfd2]/70">
                <span className="font-mono tabular-nums text-[#d4af37]">{selectedPlace.order}</span>
                <span aria-hidden="true">·</span>
                <span>{getLocalizedText(selectedPlace.shortLabel, lang)}</span>
                {selectedPlace.coordsLabel && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                      <Compass className="h-3.5 w-3.5 text-[#d4af37]" aria-hidden="true" />
                      {selectedPlace.coordsLabel}
                    </span>
                  </>
                )}
              </div>

              <h3
                id="place-modal-title"
                className="font-display-lang mt-3 text-2xl font-semibold text-[#f8f6f2] sm:text-3xl"
              >
                {getLocalizedText(selectedPlace.name, lang)}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-[#e7dfd2]/88 sm:text-base">
                {getLocalizedText(selectedPlace.description, lang)}
              </p>

              <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <p className="text-xs font-medium tracking-[0.16em] text-[#d4af37] uppercase">
                  {getLocalizedText(SECTION_COPY.sacredPlaces.heritageLabel, lang)}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#e7dfd2]/82">
                  {getLocalizedText(selectedPlace.heritageNote, lang)}
                </p>
              </div>

              <div className="mt-6">
                <p className="text-xs font-medium tracking-[0.16em] text-[#e7dfd2]/65 uppercase">
                  {getLocalizedText(SECTION_COPY.sacredPlaces.traditionsLabel, lang)}
                </p>
                <ul className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#f8f6f2]">
                  {selectedPlace.traditions.map((tradition, idx) => (
                    <li key={idx} className="inline-flex items-center gap-2">
                      {idx > 0 && (
                        <span className="text-[#d4af37]" aria-hidden="true">
                          ·
                        </span>
                      )}
                      <span>{getLocalizedText(tradition, lang)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
                <button
                  type="button"
                  onClick={() => {
                    const targetId = selectedPlace.mapTargetId;
                    setSelectedPlace(null);
                    onLocateOnMap(targetId);
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#d4af37] px-6 py-2.5 text-sm font-semibold text-[#06070a] transition-colors hover:bg-[#e8c766] cursor-pointer"
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>{getLocalizedText(SECTION_COPY.sacredPlaces.viewOnMap, lang)}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedPlace(null)}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-[#e7dfd2] transition-colors hover:bg-white/10 cursor-pointer"
                >
                  {lang === 'si' ? 'වසන්න' : 'Close'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
