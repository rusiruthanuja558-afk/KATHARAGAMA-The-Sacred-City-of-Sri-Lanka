import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterPlacesByCategory,
  formatCoordinates,
  formatDistanceLabel,
  getLightingPreset,
  getLocalizedText,
  getWrappedIndex,
  haversineDistanceKm,
  isValidCoordinate,
} from './sanctuaryLogic';

test('getLocalizedText returns correct language text', () => {
  const pair = { en: 'Kiri Vehera', si: 'කිරි වෙහෙර' };
  assert.equal(getLocalizedText(pair, 'en'), 'Kiri Vehera');
  assert.equal(getLocalizedText(pair, 'si'), 'කිරි වෙහෙර');
});

test('filterPlacesByCategory filters by category or returns all items', () => {
  const sample = [
    { id: '1', category: 'shrines' as const },
    { id: '2', category: 'buddhist' as const },
    { id: '3', category: 'nature' as const },
    { id: '4', category: 'shrines' as const },
  ];
  assert.equal(filterPlacesByCategory(sample, 'all').length, 4);
  assert.deepEqual(
    filterPlacesByCategory(sample, 'shrines').map((item) => item.id),
    ['1', '4']
  );
  assert.deepEqual(
    filterPlacesByCategory(sample, 'buddhist').map((item) => item.id),
    ['2']
  );
  assert.deepEqual(
    filterPlacesByCategory(sample, 'nature').map((item) => item.id),
    ['3']
  );
});

test('getWrappedIndex wraps cleanly forward and backward', () => {
  assert.equal(getWrappedIndex(0, -1, 6), 5);
  assert.equal(getWrappedIndex(5, 1, 6), 0);
  assert.equal(getWrappedIndex(2, 2, 6), 4);
  assert.equal(getWrappedIndex(0, 1, 0), 0);
});

test('isValidCoordinate rejects out-of-bounds and NaN coordinates', () => {
  assert.equal(isValidCoordinate(6.4185, 81.3333), true);
  assert.equal(isValidCoordinate(95, 81.3), false);
  assert.equal(isValidCoordinate(6.4, 200), false);
  assert.equal(isValidCoordinate(Number.NaN, 81.3), false);
});

test('haversineDistanceKm calculates realistic distance between Kataragama Devalaya and Kiri Vehera', () => {
  const devalaya = { lat: 6.4185, lng: 81.3333 };
  const kiriVehera = { lat: 6.424, lng: 81.3324 };
  const distance = haversineDistanceKm(devalaya, kiriVehera);
  // Real-world distance is roughly 600m - 800m
  assert.ok(distance > 0.5 && distance < 0.85, `Expected ~0.62 km, got ${distance}`);
  assert.equal(haversineDistanceKm(devalaya, devalaya), 0);
});

test('haversineDistanceKm calculates realistic distance from Kataragama to Sella Kataragama', () => {
  const devalaya = { lat: 6.4185, lng: 81.3333 };
  const sella = { lat: 6.4874, lng: 81.3042 };
  const distance = haversineDistanceKm(devalaya, sella);
  assert.ok(distance > 7.5 && distance < 9.5, `Expected ~8.3 km, got ${distance}`);
});

test('formatDistanceLabel formats center, meters, and kilometers in English and Sinhala', () => {
  assert.equal(formatDistanceLabel(0, 'en'), 'Center point');
  assert.equal(formatDistanceLabel(0, 'si'), 'ප්‍රධාන කේන්ද්‍රය');
  assert.equal(formatDistanceLabel(0.62, 'en'), '620 m');
  assert.equal(formatDistanceLabel(8.34, 'en'), '8.3 km');
  assert.equal(formatDistanceLabel(8.34, 'si'), 'කි.මී. 8.3');
});

test('formatCoordinates formats northern and eastern coordinates accurately', () => {
  assert.equal(formatCoordinates(6.4185, 81.3333), '6.4185° N, 81.3333° E');
});

test('getLightingPreset returns distinct lighting rigs', () => {
  const dawn = getLightingPreset('dawn');
  const dusk = getLightingPreset('dusk');
  const midnight = getLightingPreset('midnight');
  assert.notEqual(dawn.backgroundHex, dusk.backgroundHex);
  assert.notEqual(dusk.backgroundHex, midnight.backgroundHex);
  assert.ok(midnight.lampIntensity > dawn.lampIntensity);
});
