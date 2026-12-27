export type Language = 'en' | 'si';

export interface BilingualText {
  en: string;
  si: string;
}

export type PlaceCategory = 'all' | 'shrines' | 'buddhist' | 'nature';

export interface GeoPoint {
  lat: number;
  lng: number;
}

export type LightingPresetId = 'dawn' | 'dusk' | 'midnight';

export interface LightingPresetConfig {
  id: LightingPresetId;
  backgroundHex: number;
  fogHex: number;
  fogDensity: number;
  keyColorHex: number;
  keyIntensity: number;
  keyPosition: [number, number, number];
  hemiSkyHex: number;
  hemiGroundHex: number;
  hemiIntensity: number;
  rimColorHex: number;
  rimIntensity: number;
  lampIntensity: number;
  exposure: number;
}

export const LIGHTING_PRESETS: Record<LightingPresetId, LightingPresetConfig> = {
  dawn: {
    id: 'dawn',
    backgroundHex: 0x16141a,
    fogHex: 0x1f191d,
    fogDensity: 0.017,
    keyColorHex: 0xffc68f,
    keyIntensity: 2.35,
    keyPosition: [22, 14, 16],
    hemiSkyHex: 0x8ea7c4,
    hemiGroundHex: 0x3b2c20,
    hemiIntensity: 0.9,
    rimColorHex: 0xf4a261,
    rimIntensity: 0.95,
    lampIntensity: 1.5,
    exposure: 1.12,
  },
  dusk: {
    id: 'dusk',
    backgroundHex: 0x0b0b12,
    fogHex: 0x131119,
    fogDensity: 0.02,
    keyColorHex: 0xff9b54,
    keyIntensity: 2.15,
    keyPosition: [-20, 11, 14],
    hemiSkyHex: 0x5c6f96,
    hemiGroundHex: 0x2b1e16,
    hemiIntensity: 0.72,
    rimColorHex: 0xe6b84d,
    rimIntensity: 1.1,
    lampIntensity: 2.6,
    exposure: 1.08,
  },
  midnight: {
    id: 'midnight',
    backgroundHex: 0x05070d,
    fogHex: 0x06080f,
    fogDensity: 0.022,
    keyColorHex: 0x9ab4de,
    keyIntensity: 1.05,
    keyPosition: [14, 22, -12],
    hemiSkyHex: 0x31456b,
    hemiGroundHex: 0x151214,
    hemiIntensity: 0.55,
    rimColorHex: 0xd4af37,
    rimIntensity: 0.85,
    lampIntensity: 3.4,
    exposure: 1.15,
  },
};

export function getLocalizedText(text: BilingualText, lang: Language): string {
  return lang === 'si' ? text.si : text.en;
}

export function filterPlacesByCategory<T extends { category: Exclude<PlaceCategory, 'all'> }>(
  items: readonly T[],
  category: PlaceCategory
): T[] {
  if (category === 'all') {
    return [...items];
  }
  return items.filter((item) => item.category === category);
}

export function getWrappedIndex(current: number, delta: number, length: number): number {
  if (length <= 0) {
    return 0;
  }
  return ((current + delta) % length + length) % length;
}

export function isValidCoordinate(lat: number, lng: number): boolean {
  return (
    Number.isFinite(lat) &&
    Number.isFinite(lng) &&
    lat >= -90 &&
    lat <= 90 &&
    lng >= -180 &&
    lng <= 180
  );
}

const EARTH_RADIUS_KM = 6371;

function toRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

export function haversineDistanceKm(a: GeoPoint, b: GeoPoint): number {
  if (!isValidCoordinate(a.lat, a.lng) || !isValidCoordinate(b.lat, b.lng)) {
    return 0;
  }
  const dLat = toRadians(b.lat - a.lat);
  const dLng = toRadians(b.lng - a.lng);
  const lat1 = toRadians(a.lat);
  const lat2 = toRadians(b.lat);

  const sinLat = Math.sin(dLat / 2);
  const sinLng = Math.sin(dLng / 2);
  const h = sinLat * sinLat + Math.cos(lat1) * Math.cos(lat2) * sinLng * sinLng;
  const clamped = Math.min(1, Math.max(0, h));
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(clamped));
}

export function formatDistanceLabel(km: number, lang: Language): string {
  if (km < 0.05) {
    return lang === 'si' ? 'ප්‍රධාන කේන්ද්‍රය' : 'Center point';
  }
  if (km < 1) {
    const meters = Math.round(km * 1000);
    return lang === 'si' ? `මීටර් ${meters}` : `${meters} m`;
  }
  const formatted = km.toFixed(1);
  return lang === 'si' ? `කි.මී. ${formatted}` : `${formatted} km`;
}

export function formatCoordinates(lat: number, lng: number): string {
  const latDir = lat >= 0 ? 'N' : 'S';
  const lngDir = lng >= 0 ? 'E' : 'W';
  return `${Math.abs(lat).toFixed(4)}° ${latDir}, ${Math.abs(lng).toFixed(4)}° ${lngDir}`;
}

export function getLightingPreset(id: LightingPresetId): LightingPresetConfig {
  return LIGHTING_PRESETS[id] ?? LIGHTING_PRESETS.dusk;
}
