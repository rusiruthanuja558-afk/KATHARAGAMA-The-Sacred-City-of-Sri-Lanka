import { useEffect, useRef } from 'react';
import { ArrowDown, Compass } from 'lucide-react';
import { HERO_COPY, IMAGES } from '../data/kataragamaData';
import { getLocalizedText, Language } from '../utils/sanctuaryLogic';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  lang: Language;
}

export function HeroSection({ lang }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const bgLayerRef = useRef<HTMLDivElement | null>(null);
  const particlesCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Subtle mouse-movement depth parallax on hero backdrop
  useEffect(() => {
    const heroEl = heroRef.current;
    const bgEl = bgLayerRef.current;
    if (!heroEl || !bgEl) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const onPointerMove = (event: PointerEvent) => {
      const rect = heroEl.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
      const ny = (event.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
      bgEl.style.transform = `translate3d(${(-nx * 18).toFixed(1)}px, ${(-ny * 12).toFixed(1)}px, 0) scale(1.05)`;
    };

    heroEl.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      heroEl.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  // Lightweight floating sacred gold ember particles
  useEffect(() => {
    const canvas = particlesCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const count = 42;
    const particles = Array.from({ length: count }, (_, idx) => ({
      x: ((idx * 173) % 1000) / 1000 * width,
      y: ((idx * 317) % 1000) / 1000 * height,
      r: 0.9 + (idx % 4) * 0.65,
      vx: ((idx % 2 === 0 ? 1 : -1) * (0.08 + (idx % 5) * 0.03)),
      vy: -(0.16 + (idx % 7) * 0.045),
      alpha: 0.25 + (idx % 5) * 0.13,
    }));

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(232, 199, 102, ${p.alpha})`;
        ctx.fill();
      }
    };

    if (prefersReduced) {
      drawStatic();
      return;
    }

    let rafId = 0;
    const onResize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', onResize, { passive: true });

    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -8) {
          p.y = height + 8;
        }
        if (p.x < -8) {
          p.x = width + 8;
        } else if (p.x > width + 8) {
          p.x = -8;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(232, 199, 102, ${p.alpha})`;
        ctx.fill();
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#06070a]"
    >
      {/* Parallax Cinematic Backdrop */}
      <div
        ref={bgLayerRef}
        className="absolute inset-0 transition-transform duration-500 ease-out"
        style={{ transform: 'scale(1.04)' }}
      >
        <SafeImage
          src={IMAGES.hero}
          alt={
            lang === 'si'
              ? 'සැන්දෑ පහන් එළියෙන් දිදුලන කතරගම පූජනීය නගරය සහ කිරි වෙහෙර'
              : 'Kataragama sacred temple complex illuminated by oil lamps at twilight sunset'
          }
          loading="eager"
          className="animate-ken-burns h-full w-full object-cover object-center"
        />
      </div>

      {/* Measured atmospheric sunset-to-midnight contrast scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(217,107,39,0.14),rgba(6,7,10,0.68)_62%,rgba(6,7,10,0.92)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#06070a]/72 via-[#06070a]/28 to-[#06070a]"
      />

      {/* Floating sacred light particles */}
      <canvas
        ref={particlesCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Centered Editorial Glass Content */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-5 pt-24 pb-20 text-center sm:px-8">
        <p className="mb-4 text-xs font-medium tracking-[0.26em] text-[#e8c766] uppercase">
          {getLocalizedText(HERO_COPY.regionNote, lang)}
        </p>

        <h1 className="font-display-lang text-balance text-5xl font-semibold tracking-[0.08em] text-[#f8f6f2] drop-shadow-[0_12px_36px_rgba(0,0,0,0.65)] sm:text-6xl md:text-7xl lg:text-[5.2rem]">
          {getLocalizedText(HERO_COPY.title, lang)}
        </h1>

        <p className="mt-4 text-base font-medium tracking-[0.24em] text-[#e7dfd2] uppercase sm:text-lg">
          {getLocalizedText(HERO_COPY.subtitle, lang)}
        </p>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#f8f6f2]/92 sm:text-lg">
          {HERO_COPY.taglineSinhala}
        </p>

        {lang === 'en' && (
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#e7dfd2]/78 sm:text-base">
            {HERO_COPY.taglineEnglish}
          </p>
        )}

        {/* Primary & Secondary Actions */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#sacred-places"
            className="btn-gold-shimmer relative inline-flex min-h-[48px] items-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-[#d4af37] to-[#e8c766] px-7 py-3 text-sm font-semibold tracking-wide text-[#06070a] shadow-[0_12px_34px_rgba(212,175,55,0.34)] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] whitespace-nowrap shrink-0"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            <span>{getLocalizedText(HERO_COPY.cta, lang)}</span>
          </a>

          <a
            href="#sanctuary-3d"
            className="glass-nav inline-flex min-h-[48px] items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-[#f8f6f2] transition-all duration-200 hover:border-[#d4af37]/50 hover:bg-white/10 whitespace-nowrap shrink-0"
          >
            {getLocalizedText(HERO_COPY.secondaryCta, lang)}
          </a>
        </div>
      </div>

      {/* Gentle bottom scroll cue */}
      <a
        href="#sacred-places"
        aria-label={lang === 'si' ? 'පහළට අනුචලනය කරන්න' : 'Scroll to sacred places'}
        className="animate-gentle-float absolute bottom-7 left-1/2 z-10 -translate-x-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/18 bg-[#06070a]/50 text-[#e7dfd2] backdrop-blur-md transition-colors hover:border-[#d4af37]/60 hover:text-[#e8c766]"
      >
        <ArrowDown className="h-4 w-4" aria-hidden="true" />
      </a>
    </section>
  );
}
