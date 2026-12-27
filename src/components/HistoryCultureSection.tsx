import { HISTORY_CHAPTERS, SECTION_COPY } from '../data/kataragamaData';
import { getLocalizedText, Language } from '../utils/sanctuaryLogic';
import { SafeImage } from './SafeImage';

interface HistoryCultureSectionProps {
  lang: Language;
}

export function HistoryCultureSection({ lang }: HistoryCultureSectionProps) {
  return (
    <section
      id="history"
      className="relative mx-auto max-w-[1440px] px-4 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mb-14 max-w-3xl">
        <p className="mb-3 text-xs font-medium tracking-[0.2em] text-[#d4af37] uppercase">
          {getLocalizedText(SECTION_COPY.history.eyebrow, lang)}
        </p>
        <h2 className="font-display-lang text-balance text-3xl font-semibold tracking-tight text-[#f8f6f2] sm:text-4xl lg:text-5xl">
          {getLocalizedText(SECTION_COPY.history.title, lang)}
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-[#e7dfd2]/78 sm:text-base">
          {getLocalizedText(SECTION_COPY.history.description, lang)}
        </p>
      </div>

      <div className="space-y-12 lg:space-y-16">
        {HISTORY_CHAPTERS.map((chapter, index) => {
          const isCultureAnchor = chapter.id === 'esala-tradition';
          const imageFirst = index % 2 === 1;
          return (
            <article
              key={chapter.id}
              id={isCultureAnchor ? 'culture' : undefined}
              className="gsap-reveal glass-panel grid overflow-hidden rounded-3xl lg:grid-cols-12 lg:items-stretch"
            >
              <div
                className={`relative min-h-[280px] overflow-hidden sm:min-h-[340px] lg:col-span-6 ${
                  imageFirst ? 'lg:order-1' : 'lg:order-2'
                }`}
              >
                <SafeImage
                  src={chapter.image}
                  alt={getLocalizedText(chapter.imageAlt, lang)}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#06070a]/70 via-transparent to-transparent"
                />
              </div>

              <div
                className={`flex flex-col justify-center p-7 sm:p-10 lg:col-span-6 lg:p-12 ${
                  imageFirst ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <div className="flex items-center gap-3 text-xs text-[#e7dfd2]/65">
                  <span className="font-mono tabular-nums text-[#d4af37]">{chapter.index}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tracking-[0.14em] uppercase">
                    {getLocalizedText(chapter.kicker, lang)}
                  </span>
                </div>

                <h3 className="font-display-lang mt-4 text-balance text-2xl font-semibold text-[#f8f6f2] sm:text-3xl">
                  {getLocalizedText(chapter.title, lang)}
                </h3>

                <p className="mt-4 max-w-[65ch] text-sm leading-relaxed text-[#e7dfd2]/82 sm:text-base">
                  {getLocalizedText(chapter.body, lang)}
                </p>

                <p className="mt-6 border-t border-white/10 pt-5 text-sm italic text-[#e8c766]/92">
                  {getLocalizedText(chapter.highlight, lang)}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
