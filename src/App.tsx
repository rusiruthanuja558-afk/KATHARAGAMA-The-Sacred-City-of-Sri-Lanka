import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SacredPlacesSection } from './components/SacredPlacesSection';
import { Interactive3DSanctuary } from './components/Interactive3DSanctuary';
import { HistoryCultureSection } from './components/HistoryCultureSection';
import { NatureWildlifeSection } from './components/NatureWildlifeSection';
import { PhotoGallerySection } from './components/PhotoGallerySection';
import { InteractiveMapSection } from './components/InteractiveMapSection';
import { Footer } from './components/Footer';
import { Language } from './utils/sanctuaryLogic';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [lang, setLang] = useState<Language>('en');
  const [focusedMapId, setFocusedMapId] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === 'si'
        ? 'කතරගම – ශ්‍රී ලංකාවේ පූජනීය නගරය'
        : 'Kataragama – The Sacred City of Sri Lanka';
  }, [lang]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.gsap-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.78,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, []);

  const handleLocateOnMap = (mapTargetId: string) => {
    setFocusedMapId(mapTargetId);
    const mapSection = document.getElementById('explore');
    if (mapSection) {
      mapSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#06070a] text-[#f8f6f2]">
      <Navbar lang={lang} onToggleLang={setLang} />

      <main>
        <HeroSection lang={lang} />
        <SacredPlacesSection lang={lang} onLocateOnMap={handleLocateOnMap} />
        <Interactive3DSanctuary lang={lang} />
        <HistoryCultureSection lang={lang} />
        <NatureWildlifeSection lang={lang} />
        <PhotoGallerySection lang={lang} />
        <InteractiveMapSection lang={lang} focusedDestinationId={focusedMapId} />
      </main>

      <Footer lang={lang} onToggleLang={setLang} onLocateOnMap={handleLocateOnMap} />
    </div>
  );
}

export default App;
