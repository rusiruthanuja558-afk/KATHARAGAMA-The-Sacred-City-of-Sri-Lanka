import { useEffect, useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/kataragamaData';
import { getLocalizedText, Language } from '../utils/sanctuaryLogic';

interface NavbarProps {
  lang: Language;
  onToggleLang: (next: Language) => void;
}

export function Navbar({ lang, onToggleLang }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="fixed top-0 right-0 left-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`mx-auto flex h-14 max-w-[1400px] items-center justify-between gap-4 rounded-2xl px-4 transition-all duration-300 sm:h-16 sm:px-6 lg:gap-8 ${
          scrolled ? 'glass-nav' : 'bg-[#06070a]/45 border border-white/[0.08] backdrop-blur-md'
        }`}
      >
        {/* Zone 1: Single-line Wordmark */}
        <a
          href="#home"
          className="font-display-lang text-base font-semibold tracking-[0.16em] text-[#f8f6f2] whitespace-nowrap shrink-0 transition-colors hover:text-[#e8c766] sm:text-lg"
        >
          {lang === 'si' ? 'කතරගම' : 'KATHARAGAMA'}
        </a>

        {/* Zone 2: Single-line Navigation Links */}
        <nav
          aria-label={lang === 'si' ? 'ප්‍රධාන මෙනුව' : 'Primary navigation'}
          className="hidden items-center gap-5 lg:flex xl:gap-7"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="group relative py-1 text-xs font-medium tracking-[0.12em] text-[#e7dfd2]/82 uppercase whitespace-nowrap shrink-0 transition-colors hover:text-[#f8f6f2]"
            >
              {getLocalizedText(item.label, lang)}
              <span className="absolute right-0 bottom-0 left-0 h-px origin-center scale-x-0 bg-[#d4af37] transition-transform duration-200 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher + Mobile Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            role="group"
            aria-label={lang === 'si' ? 'භාෂාව තෝරන්න' : 'Select language'}
            className="flex items-center rounded-xl border border-white/12 bg-white/[0.05] p-0.5"
          >
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              aria-pressed={lang === 'en'}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#d4af37] text-[#06070a]'
                  : 'text-[#e7dfd2]/78 hover:text-[#f8f6f2]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('si')}
              aria-pressed={lang === 'si'}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                lang === 'si'
                  ? 'bg-[#d4af37] text-[#06070a]'
                  : 'text-[#e7dfd2]/78 hover:text-[#f8f6f2]'
              }`}
            >
              සිංහල
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={
              menuOpen
                ? lang === 'si'
                  ? 'මෙනුව වසන්න'
                  : 'Close menu'
                : lang === 'si'
                  ? 'මෙනුව විවෘත කරන්න'
                  : 'Open menu'
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.05] text-[#f8f6f2] transition-colors hover:border-[#d4af37]/50 lg:hidden cursor-pointer"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Glass Navigation Drawer */}
      {menuOpen && (
        <nav
          aria-label={lang === 'si' ? 'ජංගම මෙනුව' : 'Mobile navigation'}
          className="glass-nav mx-auto mt-2 max-w-[1400px] rounded-2xl p-3 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-4 text-sm font-medium text-[#e7dfd2] transition-colors hover:bg-white/10 hover:text-[#f8f6f2]"
              >
                {getLocalizedText(item.label, lang)}
              </a>
            ))}
          </div>
          <div className="mt-2 flex items-center gap-2 border-t border-white/10 pt-3 px-2 text-xs text-[#e7dfd2]/65">
            <Globe className="h-3.5 w-3.5 text-[#d4af37]" aria-hidden="true" />
            <span>{lang === 'si' ? 'ඉංග්‍රීසි / සිංහල' : 'English / සිංහල'}</span>
          </div>
        </nav>
      )}
    </header>
  );
}
