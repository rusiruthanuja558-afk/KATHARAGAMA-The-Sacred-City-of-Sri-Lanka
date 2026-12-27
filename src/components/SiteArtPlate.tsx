interface SiteArtPlateProps {
  variant: 'sella' | 'bodhiya' | 'city';
  className?: string;
  title?: string;
}

/**
 * Bespoke museum-grade inline SVG visual plates for sacred destinations
 * beyond the six generated documentary photographs.
 */
export function SiteArtPlate({ variant, className = '', title }: SiteArtPlateProps) {
  if (variant === 'bodhiya') {
    return (
      <div
        className={`relative h-full w-full overflow-hidden bg-[radial-gradient(circle_at_50%_22%,rgba(47,111,78,0.42),rgba(10,14,15,0.98)_72%)] ${className}`}
        role="img"
        aria-label={title ?? 'Ashtapala Bodhiya sacred tree illustration'}
      >
        <svg
          viewBox="0 0 640 480"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="bodhiGlow" cx="50%" cy="38%" r="48%">
              <stop offset="0%" stopColor="#e8c766" stopOpacity="0.42" />
              <stop offset="55%" stopColor="#2f6f4e" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#070a0d" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="bodhiTrunk" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#d4af37" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#5e4b2c" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          <rect width="640" height="480" fill="url(#bodhiGlow)" />
          {/* Concentric sacred rings */}
          <circle cx="320" cy="200" r="158" fill="none" stroke="#d4af37" strokeOpacity="0.16" strokeWidth="1" />
          <circle cx="320" cy="200" r="126" fill="none" stroke="#e8c766" strokeOpacity="0.12" strokeDasharray="3 7" />
          <circle cx="320" cy="200" r="94" fill="none" stroke="#2f6f4e" strokeOpacity="0.45" strokeWidth="1.2" />
          {/* Soft layered canopy */}
          <ellipse cx="320" cy="182" rx="142" ry="88" fill="#173828" fillOpacity="0.72" />
          <ellipse cx="268" cy="196" rx="92" ry="62" fill="#214d36" fillOpacity="0.66" />
          <ellipse cx="378" cy="196" rx="92" ry="62" fill="#1e4632" fillOpacity="0.68" />
          <ellipse cx="320" cy="150" rx="88" ry="52" fill="#2f6f4e" fillOpacity="0.58" />
          {/* Sacred Bodhi leaves shimmering in gold */}
          {[
            [245, 148, -18], [295, 118, 8], [352, 124, 22], [402, 162, 34],
            [222, 198, -32], [322, 178, -6], [375, 206, 18], [278, 212, -12],
          ].map(([cx, cy, rot], idx) => (
            <path
              key={idx}
              transform={`translate(${cx} ${cy}) rotate(${rot})`}
              d="M0,-14 C10,-6 12,8 0,16 C-12,8 -10,-6 0,-14 Z M0,16 L0,24"
              fill={idx % 2 === 0 ? '#d4af37' : '#e8c766'}
              fillOpacity={idx % 2 === 0 ? '0.42' : '0.3'}
              stroke="#f8f6f2"
              strokeOpacity="0.35"
              strokeWidth="0.6"
            />
          ))}
          {/* Sculpted trunk & stone shrine platform */}
          <path
            d="M294,400 C302,340 306,288 308,236 C300,220 278,210 258,204 C284,204 304,212 314,226 C318,204 319,184 320,166 C321,186 323,206 327,226 C338,212 358,202 384,200 C360,210 340,220 332,238 C334,290 338,340 346,400 Z"
            fill="url(#bodhiTrunk)"
          />
          {/* Gold railing terrace */}
          <rect x="172" y="384" width="296" height="16" rx="2" fill="#181c24" stroke="#d4af37" strokeOpacity="0.45" />
          <rect x="148" y="400" width="344" height="24" rx="2" fill="#101319" stroke="#e7dfd2" strokeOpacity="0.18" />
          {/* Tiny oil flames */}
          {[205, 250, 295, 345, 390, 435].map((x) => (
            <g key={x}>
              <ellipse cx={x} cy="380" rx="5" ry="2.2" fill="#8b6914" />
              <path d={`M${x},379 Q${x - 3},371 ${x},366 Q${x + 3},371 ${x},379`} fill="#f5a642" />
            </g>
          ))}
        </svg>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06070a]/85 via-transparent to-transparent" />
      </div>
    );
  }

  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-[radial-gradient(circle_at_60%_28%,rgba(217,107,39,0.28),rgba(11,13,20,0.98)_70%)] ${className}`}
      role="img"
      aria-label={title ?? 'Sella Kataragama riverside temple illustration'}
    >
      <svg
        viewBox="0 0 640 480"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="sellaSun" cx="62%" cy="32%" r="42%">
            <stop offset="0%" stopColor="#e8c766" stopOpacity="0.52" />
            <stop offset="48%" stopColor="#d96b27" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#07090f" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="riverRibbon" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#12212b" stopOpacity="0.88" />
            <stop offset="50%" stopColor="#d4af37" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#102026" stopOpacity="0.92" />
          </linearGradient>
        </defs>
        <rect width="640" height="480" fill="url(#sellaSun)" />
        {/* Horizon sacred sun disc */}
        <circle cx="396" cy="158" r="68" fill="#e8c766" fillOpacity="0.22" stroke="#e8c766" strokeOpacity="0.32" />
        {/* Distant hills */}
        <path d="M0,290 Q120,210 245,258 T490,242 T640,275 L640,480 L0,480 Z" fill="#0f171b" />
        <path d="M0,318 Q170,256 340,292 T640,280 L640,480 L0,480 Z" fill="#0c1317" />
        {/* Traditional stepped shrine pavilion */}
        <g transform="translate(220 198)">
          <rect x="0" y="96" width="200" height="22" fill="#171a22" stroke="#d4af37" strokeOpacity="0.35" />
          <rect x="26" y="64" width="148" height="32" fill="#13161e" stroke="#e7dfd2" strokeOpacity="0.22" />
          {[46, 78, 122, 154].map((x) => (
            <rect key={x} x={x} y="64" width="6" height="32" fill="#d4af37" fillOpacity="0.58" />
          ))}
          {/* Tiered terracotta roofs */}
          <polygon points="10,64 100,26 190,64" fill="#6b2e1b" stroke="#d4af37" strokeOpacity="0.4" strokeWidth="1" />
          <polygon points="48,38 100,10 152,38" fill="#813820" stroke="#e8c766" strokeOpacity="0.45" strokeWidth="1" />
          {/* Pinnacle */}
          <line x1="100" y1="0" x2="100" y2="12" stroke="#e8c766" strokeWidth="2.5" />
          <circle cx="100" cy="0" r="3" fill="#f8f6f2" />
          {/* Glowing inner doorway */}
          <rect x="90" y="72" width="20" height="24" rx="2" fill="#f2a949" fillOpacity="0.72" />
        </g>
        {/* Curving Menik river foreground */}
        <path d="M0,378 Q190,342 360,376 T640,362 L640,480 L0,480 Z" fill="url(#riverRibbon)" />
        <path d="M90,418 Q250,402 420,420" fill="none" stroke="#e8c766" strokeOpacity="0.35" strokeWidth="1.2" />
        <path d="M160,446 Q320,432 510,444" fill="none" stroke="#f8f6f2" strokeOpacity="0.18" strokeWidth="1" />
        {/* Warm riverside oil lamps */}
        {[128, 178, 466, 514].map((x) => (
          <path key={x} d={`M${x},362 Q${x - 3},354 ${x},348 Q${x + 3},354 ${x},362`} fill="#f5a642" />
        ))}
      </svg>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06070a]/85 via-transparent to-transparent" />
    </div>
  );
}
