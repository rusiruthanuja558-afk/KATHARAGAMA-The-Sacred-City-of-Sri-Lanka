import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Compass, MapPin } from 'lucide-react';
import { MAP_DESTINATIONS, SECTION_COPY } from '../data/kataragamaData';
import {
  formatCoordinates,
  formatDistanceLabel,
  getLocalizedText,
  haversineDistanceKm,
  isValidCoordinate,
  Language,
} from '../utils/sanctuaryLogic';
import { SafeImage } from './SafeImage';
import { SiteArtPlate } from './SiteArtPlate';

interface InteractiveMapSectionProps {
  lang: Language;
  focusedDestinationId: string | null;
}

const DEVALAYA_CENTER = { lat: 6.4185, lng: 81.3333 };

export function InteractiveMapSection({ lang, focusedDestinationId }: InteractiveMapSectionProps) {
  const mapElRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Record<string, L.Marker>>({});
  const hasMountedViewRef = useRef(false);
  const [selectedId, setSelectedId] = useState<string>(focusedDestinationId ?? 'devalaya');
  const [tileError, setTileError] = useState(false);

  const selectedDestination =
    MAP_DESTINATIONS.find((dest) => dest.id === selectedId) ?? MAP_DESTINATIONS[0];

  useEffect(() => {
    if (focusedDestinationId && MAP_DESTINATIONS.some((d) => d.id === focusedDestinationId)) {
      setSelectedId(focusedDestinationId);
    }
  }, [focusedDestinationId]);

  useEffect(() => {
    const container = mapElRef.current;
    if (!container || mapRef.current) {
      return;
    }

    const initialDest =
      MAP_DESTINATIONS.find((d) => d.id === (focusedDestinationId ?? 'devalaya')) ??
      MAP_DESTINATIONS[0];

    const map = L.map(container, {
      center: [initialDest.lat, initialDest.lng],
      zoom: initialDest.id === 'yala-national-park' ? 11 : 14,
      zoomControl: true,
      scrollWheelZoom: false,
    });

    const tileLayer = L.tileLayer(
      'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
      {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19,
      }
    );

    let tileErrors = 0;
    tileLayer.on('tileerror', () => {
      tileErrors += 1;
      if (tileErrors >= 4) {
        setTileError(true);
      }
    });
    tileLayer.addTo(map);

    const tilePane = map.getPane('tilePane');
    if (tilePane) {
      tilePane.classList.add('kataragama-osm-dark');
    }

    MAP_DESTINATIONS.forEach((dest) => {
      const icon = L.divIcon({
        className: 'kataragama-leaflet-icon',
        html: `<div class="kataragama-marker-pin" style="width:18px;height:18px;"></div>`,
        iconSize: [18, 18],
        iconAnchor: [9, 9],
      });
      const marker = L.marker([dest.lat, dest.lng], {
        icon,
        title: dest.name.en,
      })
        .addTo(map)
        .on('click', () => {
          setSelectedId(dest.id);
        });
      markersRef.current[dest.id] = marker;
    });

    mapRef.current = map;

    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize({ animate: false });
    });
    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
      map.stop();
      map.remove();
      mapRef.current = null;
      markersRef.current = {};
      hasMountedViewRef.current = false;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    MAP_DESTINATIONS.forEach((dest) => {
      const marker = markersRef.current[dest.id];
      if (!marker) return;
      const isActive = dest.id === selectedId;
      marker.setIcon(
        L.divIcon({
          className: 'kataragama-leaflet-icon',
          html: `<div class="kataragama-marker-pin ${isActive ? 'kataragama-marker-pin--active' : ''}" style="width:${isActive ? 22 : 16}px;height:${isActive ? 22 : 16}px;"></div>`,
          iconSize: isActive ? [22, 22] : [16, 16],
          iconAnchor: isActive ? [11, 11] : [8, 8],
        })
      );
    });

    if (!isValidCoordinate(selectedDestination.lat, selectedDestination.lng)) {
      return;
    }

    const zoomLevel = selectedDestination.id === 'yala-national-park' ? 11 : 14;

    if (!hasMountedViewRef.current) {
      hasMountedViewRef.current = true;
      map.setView([selectedDestination.lat, selectedDestination.lng], zoomLevel, {
        animate: false,
      });
      return;
    }

    map.stop();
    map.invalidateSize({ animate: false });
    const size = map.getSize();
    const target: [number, number] = [selectedDestination.lat, selectedDestination.lng];

    if (size.x > 0 && size.y > 0) {
      map.flyTo(target, zoomLevel, {
        duration: 0.9,
      });
    } else {
      map.setView(target, zoomLevel, { animate: false });
    }
  }, [selectedId, selectedDestination]);

  const distanceKm = haversineDistanceKm(DEVALAYA_CENTER, {
    lat: selectedDestination.lat,
    lng: selectedDestination.lng,
  });

  return (
    <section
      id="explore"
      className="relative mx-auto max-w-[1440px] px-4 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="mb-3 text-xs font-medium tracking-[0.2em] text-[#d4af37] uppercase">
            {getLocalizedText(SECTION_COPY.map.eyebrow, lang)}
          </p>
          <h2 className="font-display-lang text-balance text-3xl font-semibold tracking-tight text-[#f8f6f2] sm:text-4xl lg:text-5xl">
            {getLocalizedText(SECTION_COPY.map.title, lang)}
          </h2>
        </div>
        <p className="max-w-lg text-sm leading-relaxed text-[#e7dfd2]/78 sm:text-base">
          {getLocalizedText(SECTION_COPY.map.description, lang)}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Destination List */}
        <div className="glass-panel flex flex-col gap-2 rounded-3xl p-4 sm:p-5 lg:col-span-4">
          {MAP_DESTINATIONS.map((dest) => {
            const isSelected = dest.id === selectedId;
            const km = haversineDistanceKm(DEVALAYA_CENTER, { lat: dest.lat, lng: dest.lng });
            return (
              <button
                key={dest.id}
                type="button"
                onClick={() => setSelectedId(dest.id)}
                className={`flex w-full items-start justify-between gap-3 rounded-2xl p-3.5 text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#d4af37]/16 border border-[#d4af37]/45 text-[#f8f6f2]'
                    : 'border border-transparent hover:bg-white/[0.06] text-[#e7dfd2]/85'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <MapPin
                      className={`h-4 w-4 shrink-0 ${isSelected ? 'text-[#d96b27]' : 'text-[#d4af37]/70'}`}
                      aria-hidden="true"
                    />
                    <span className="truncate text-sm font-semibold">
                      {getLocalizedText(dest.name, lang)}
                    </span>
                  </div>
                  <p className="mt-1 pl-6 text-xs text-[#e7dfd2]/65">
                    {getLocalizedText(dest.subtitle, lang)}
                  </p>
                </div>
                <span className="font-mono tabular-nums text-[11px] text-[#e7dfd2]/65 whitespace-nowrap shrink-0 pt-0.5">
                  {formatDistanceLabel(km, lang)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Real Leaflet Map + Selected Landmark Card */}
        <div className="flex flex-col gap-6 lg:col-span-8">
          <div className="relative h-[380px] w-full overflow-hidden rounded-3xl border border-white/10 bg-[#090b10] shadow-[0_24px_60px_rgba(0,0,0,0.55)] sm:h-[440px]">
            <div
              ref={mapElRef}
              data-testid="kataragama-leaflet-map"
              className="h-full w-full z-0"
              aria-label={getLocalizedText(SECTION_COPY.map.title, lang)}
            />
            {tileError && (
              <div className="pointer-events-none absolute top-3 right-3 z-10 max-w-xs rounded-xl bg-[#06070a]/88 px-3 py-2 text-[11px] text-[#e7dfd2]/80 border border-white/12">
                {getLocalizedText(SECTION_COPY.map.tileFallbackNote, lang)}
              </div>
            )}
          </div>

          {/* Active Destination Glass Detail Strip */}
          <div className="glass-panel grid overflow-hidden rounded-3xl sm:grid-cols-12">
            <div className="relative h-44 sm:col-span-5 sm:h-auto">
              {selectedDestination.image ? (
                <SafeImage
                  src={selectedDestination.image}
                  alt={getLocalizedText(selectedDestination.name, lang)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <SiteArtPlate
                  variant={selectedDestination.artVariant ?? 'sella'}
                  title={getLocalizedText(selectedDestination.name, lang)}
                />
              )}
            </div>
            <div className="flex flex-col justify-center p-6 sm:col-span-7">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#e7dfd2]/65">
                <span className="inline-flex items-center gap-1.5 font-mono tabular-nums text-[#d4af37]">
                  <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                  {formatCoordinates(selectedDestination.lat, selectedDestination.lng)}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {getLocalizedText(SECTION_COPY.map.distanceFromDevalaya, lang)}:{' '}
                  <strong className="font-medium text-[#f8f6f2]">
                    {formatDistanceLabel(distanceKm, lang)}
                  </strong>
                </span>
              </div>
              <h3 className="font-display-lang mt-2 text-xl font-semibold text-[#f8f6f2]">
                {getLocalizedText(selectedDestination.name, lang)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#e7dfd2]/78">
                {getLocalizedText(selectedDestination.description, lang)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
