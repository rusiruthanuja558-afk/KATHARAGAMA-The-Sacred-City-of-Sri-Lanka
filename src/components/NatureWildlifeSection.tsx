import { useState } from 'react';
import { Bird, Feather, Footprints, Trees, Waves } from 'lucide-react';
import { IMAGES, SECTION_COPY, WILDLIFE_ITEMS, WildlifeItem } from '../data/kataragamaData';
import { getLocalizedText, Language } from '../utils/sanctuaryLogic';
import { SafeImage } from './SafeImage';

interface NatureWildlifeSectionProps {
  lang: Language;
}

function getWildlifeIcon(key: WildlifeItem['iconKey']) {
  switch (key) {
    case 'elephant':
      return <Footprints className="h-4 w-4" aria-hidden="true" />;
    case 'peacock':
      return <Feather className="h-4 w-4" aria-hidden="true" />;
    case 'deer':
      return <Footprints className="h-4 w-4" aria-hidden="true" />;
    case 'bird':
      return <Bird className="h-4 w-4" aria-hidden="true" />;
    case 'forest':
      return <Trees className="h-4 w-4" aria-hidden="true" />;
    case 'river':
      return <Waves className="h-4 w-4" aria-hidden="true" />;
  }
}

export function NatureWildlifeSection({ lang }: NatureWildlifeSectionProps) {
  const [activeId, setActiveId] = useState<string>('elephants');
  const activeItem = WILDLIFE_ITEMS.find((item) => item.id === activeId) ?? WILDLIFE_ITEMS[0];
  const heroPhoto = activeItem.iconKey === 'river' ? IMAGES.menikGanga : IMAGES.yalaWildlife;

  return (
    <section
      id="nature"
      className="relative mx-auto max-w-[1440px] px-4 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      {/* Subtle Forest Green ambient wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[520px] w-[780px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2f6f4e]/14 blur-[120px]"
      />

      <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="mb-3 text-xs font-medium tracking-[0.2em] text-[#64a882] uppercase">
            {getLocalizedText(SECTION_COPY.nature.eyebrow, lang)}
          </p>
          <h2 className="font-display-lang text-balance text-3xl font-semibold tracking-tight text-[#f8f6f2] sm:text-4xl lg:text-5xl">
            {getLocalizedText(SECTION_COPY.nature.title, lang)}
          </h2>
        </div>
        <p className="max-w-lg text-sm leading-relaxed text-[#e7dfd2]/78 sm:text-base">
          {getLocalizedText(SECTION_COPY.nature.description, lang)}
        </p>
      </div>

      {/* Main Panoramic Showcase */}
      <div className="gsap-reveal glass-panel relative overflow-hidden rounded-3xl">
        <div className="relative h-[340px] w-full overflow-hidden sm:h-[440px] lg:h-[490px]">
          <SafeImage
            src={heroPhoto}
            alt={getLocalizedText(activeItem.name, lang)}
            className="h-full w-full object-cover transition-all duration-700"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#06070a]/92 via-[#06070a]/30 to-transparent"
          />
          <div className="absolute right-0 bottom-0 left-0 p-6 sm:p-10">
            <p className="text-xs font-medium tracking-[0.16em] text-[#e8c766] uppercase">
              {getLocalizedText(activeItem.habitat, lang)}
            </p>
            <h3 className="font-display-lang mt-2 text-2xl font-semibold text-[#f8f6f2] sm:text-4xl">
              {getLocalizedText(activeItem.name, lang)}
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#e7dfd2]/88 sm:text-base">
              {getLocalizedText(activeItem.description, lang)}
            </p>
          </div>
        </div>

        {/* Interactive Wildlife & Habitat Selector Grid */}
        <div className="grid border-t border-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {WILDLIFE_ITEMS.map((item) => {
            const isSelected = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                aria-pressed={isSelected}
                className={`flex flex-col items-start gap-2 border-b border-r border-white/[0.07] p-5 text-left transition-colors cursor-pointer sm:p-6 ${
                  isSelected
                    ? 'bg-[#2f6f4e]/24 text-[#f8f6f2]'
                    : 'hover:bg-white/[0.04] text-[#e7dfd2]/82'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span className={isSelected ? 'text-[#e8c766]' : 'text-[#64a882]'}>
                    {getWildlifeIcon(item.iconKey)}
                  </span>
                  <span className="text-[11px] text-[#e7dfd2]/58">
                    {getLocalizedText(item.habitat, lang)}
                  </span>
                </div>
                <span className="font-display-lang text-base font-semibold text-[#f8f6f2]">
                  {getLocalizedText(item.name, lang)}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
