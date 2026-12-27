import { NAV_ITEMS, SACRED_PLACES, SECTION_COPY } from '../data/kataragamaData';
import { getLocalizedText, Language } from '../utils/sanctuaryLogic';

interface FooterProps {
  lang: Language;
  onToggleLang: (next: Language) => void;
  onLocateOnMap: (mapTargetId: string) => void;
}

export function Footer({ lang, onToggleLang, onLocateOnMap }: FooterProps) {
  return (
    <footer className="relative mt-16 border-t border-white/10 bg-[#040508]">
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <h2 className="font-display-lang text-2xl font-semibold tracking-[0.08em] text-[#f8f6f2] sm:text-3xl">
              {getLocalizedText(SECTION_COPY.footer.title, lang)}
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#e7dfd2]/72">
              {getLocalizedText(SECTION_COPY.footer.tagline, lang)}
            </p>

            {/* Footer Language Switcher */}
            <div className="mt-6 flex items-center gap-3">
              <span className="text-xs tracking-[0.16em] text-[#e7dfd2]/55 uppercase">
                {getLocalizedText(SECTION_COPY.footer.languageLabel, lang)}
              </span>
              <div className="flex items-center rounded-xl border border-white/12 bg-white/[0.04] p-0.5">
                <button
                  type="button"
                  onClick={() => onToggleLang('en')}
                  aria-pressed={lang === 'en'}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    lang === 'en'
                      ? 'bg-[#d4af37] text-[#06070a]'
                      : 'text-[#e7dfd2]/78 hover:text-[#f8f6f2]'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => onToggleLang('si')}
                  aria-pressed={lang === 'si'}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    lang === 'si'
                      ? 'bg-[#d4af37] text-[#06070a]'
                      : 'text-[#e7dfd2]/78 hover:text-[#f8f6f2]'
                  }`}
                >
                  සිංහල
                </button>
              </div>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.18em] text-[#d4af37] uppercase">
              {getLocalizedText(SECTION_COPY.footer.quickNav, lang)}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#e7dfd2]/78">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a href={item.href} className="transition-colors hover:text-[#f8f6f2]">
                    {getLocalizedText(item.label, lang)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Sacred Destinations */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.18em] text-[#d4af37] uppercase">
              {getLocalizedText(SECTION_COPY.footer.sacredCol, lang)}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#e7dfd2]/78">
              {SACRED_PLACES.slice(0, 6).map((place) => (
                <li key={place.id}>
                  <button
                    type="button"
                    onClick={() => onLocateOnMap(place.mapTargetId)}
                    className="text-left transition-colors hover:text-[#f8f6f2] cursor-pointer"
                  >
                    {getLocalizedText(place.name, lang)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Heritage & Nature */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.18em] text-[#d4af37] uppercase">
              {getLocalizedText(SECTION_COPY.footer.heritageCol, lang)}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#e7dfd2]/78">
              <li>
                <a href="#sanctuary-3d" className="transition-colors hover:text-[#f8f6f2]">
                  {getLocalizedText(SECTION_COPY.experience3d.title, lang)}
                </a>
              </li>
              <li>
                <a href="#culture" className="transition-colors hover:text-[#f8f6f2]">
                  {lang === 'si' ? 'ඇසළ පෙරහැර' : 'Esala Perahera'}
                </a>
              </li>
              <li>
                <a href="#nature" className="transition-colors hover:text-[#f8f6f2]">
                  {lang === 'si' ? 'යාල ජාතික වනෝද්‍යානය' : 'Yala National Park'}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onLocateOnMap('menik-ganga')}
                  className="text-left transition-colors hover:text-[#f8f6f2] cursor-pointer"
                >
                  {lang === 'si' ? 'මැණික් ගඟ' : 'Menik Ganga'}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#e7dfd2]/65 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {getLocalizedText(SECTION_COPY.footer.title, lang)}
          </p>
          <p className="font-medium tracking-[0.16em] text-[#e8c766]">
            {SECTION_COPY.footer.credit}
          </p>
        </div>
      </div>
    </footer>
  );
}
