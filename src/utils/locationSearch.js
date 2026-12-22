import { QUICK_LOCATIONS, POPULAR_ROUTES } from '../data/routes.js';

const ALIASES = {
  Tenkasi: ['தென்காசி'],
  Courtallam: ['Kutralam', 'Kuttralam', 'Coutrallam', 'குற்றாலம்'],
  Tirunelveli: ['Nellai', 'திருநெல்வேலி'],
  Madurai: ['மதுரை'],
  Rajapalayam: ['ராஜபாளையம்'],
  Trivandrum: ['Thiruvananthapuram', 'திருவனந்தபுரம்'],
};

export const normalizeLocation = (value) => value.normalize('NFKC').toLowerCase()
  .replace(/[^\p{L}\p{N}\p{M}]+/gu, ' ').trim().replace(/\s+/g, ' ');

function aliasesFor(label) {
  return Object.entries(ALIASES).filter(([name]) => label.includes(name))
    .flatMap(([name, aliases]) => aliases.map((alias) => label.replace(name, alias)));
}

export const LOCAL_PLACES = [
  ...QUICK_LOCATIONS.map((place) => ({
    ...place, id: `local-${place.name}`, label: place.name,
    aliases: aliasesFor(place.name), isLocal: true,
  })),
  { to: 'Tenkasi', coords: { lat: 8.9594, lng: 77.3152 } },
  ...POPULAR_ROUTES,
].map((place) => place.label ? place : ({
  id: `city-${place.to}`, label: place.to,
  address: `${place.to} — city centre; use the map for an exact address`,
  ...place.coords, aliases: aliasesFor(place.to), isLocal: true,
}));

export function distanceKm(a, b) {
  const rad = (n) => n * Math.PI / 180;
  const h = Math.sin(rad(b.lat - a.lat) / 2) ** 2
    + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(rad(b.lng - a.lng) / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(Math.min(1, h)));
}

// Allow a single typo (including a swapped adjacent pair) in longer words.
function closeWord(a, b) {
  if (a === b) return true;
  if (a.length < 4 || Math.abs(a.length - b.length) > 1) return false;
  if (a.length === b.length) {
    const diff = [...a].map((char, i) => char === b[i] ? -1 : i).filter((i) => i >= 0);
    return diff.length === 1 || (diff.length === 2 && diff[1] === diff[0] + 1
      && a[diff[0]] === b[diff[1]] && a[diff[1]] === b[diff[0]]);
  }
  const [short, long] = a.length < b.length ? [a, b] : [b, a];
  let i = 0;
  while (i < short.length && short[i] === long[i]) i++;
  return short.slice(i) === long.slice(i + 1);
}

export function matchScore(place, query) {
  const q = normalizeLocation(query);
  if (!q) return 1;
  const names = [place.label, ...(place.aliases || [])].map(normalizeLocation);
  if (names.includes(q)) return 100;
  if (names.some((name) => name.startsWith(q))) return 90;
  const words = normalizeLocation([place.label, ...(place.aliases || []), place.address].join(' ')).split(' ');
  const tokens = q.split(' ');
  if (tokens.every((token) => words.some((word) => word.startsWith(token)))) return 75;
  if (tokens.every((token) => words.some((word) => word.includes(token)))) return 60;
  if (names.some((name) => closeWord(q, name))) return 50;
  if (tokens.every((token) => words.some((word) => word.startsWith(token) || closeWord(token, word)))) return 40;
  return 0;
}

export function rankPlaces(places, query, bias, { exclude = '', limit = 8, remote = false } = {}) {
  const excluded = normalizeLocation(exclude);
  const ranked = places.filter((p) => Number.isFinite(p.lat) && Number.isFinite(p.lng)
    && Math.abs(p.lat) <= 90 && Math.abs(p.lng) <= 180 && p.label
    && (!excluded || normalizeLocation(p.label) !== excluded))
    .map((p) => ({ ...p, score: matchScore(p, query), dist: distanceKm(bias, p) }))
    .filter((p) => p.score > 0 || (remote && !p.isLocal))
    .sort((a, b) => b.score - a.score || a.dist - b.dist);
  const unique = [];
  for (const place of ranked) {
    // Same names in different towns remain separate options.
    if (!unique.some((p) => normalizeLocation(p.label) === normalizeLocation(place.label)
      && distanceKm(p, place) < 0.5)) unique.push(place);
  }
  return unique.slice(0, limit);
}

const cache = new Map();
const CACHE_TTL = 10 * 60 * 1000;

export async function searchMorePlaces(query, bias, signal, fetcher = fetch) {
  const key = `${normalizeLocation(query)}:${bias.lat.toFixed(2)},${bias.lng.toFixed(2)}`;
  const saved = cache.get(key);
  if (saved && Date.now() - saved.time < CACHE_TTL) return saved.places;
  // Keep public Photon usage light with debouncing and cached responses.
  // Configure a hosted instance for higher traffic.
  const endpoint = import.meta.env?.VITE_PLACE_SEARCH_URL
    || (import.meta.env?.PROD ? '/api/places' : 'https://photon.komoot.io/api/');
  const url = new URL(endpoint, globalThis.location?.origin || 'http://localhost');
  url.search = new URLSearchParams({ q: query.trim(), lat: bias.lat, lon: bias.lng,
    limit: '12', lang: 'en', countrycode: 'IN' }).toString();
  const response = await fetcher(url.toString(), { signal });
  if (!response.ok) throw new Error('Place search unavailable');
  const data = await response.json();
  if (!Array.isArray(data.features)) throw new Error('Invalid search response');
  const places = data.features.flatMap((feature) => {
    const p = feature.properties || {};
    const [lng, lat] = feature.geometry?.coordinates || [];
    if (String(p.countrycode).toUpperCase() !== 'IN' || !p.name
      || !Number.isFinite(lat) || !Number.isFinite(lng)) return [];
    return [{ id: `photon-${p.osm_type}-${p.osm_id}-${lat}-${lng}`, label: p.name,
      address: [...new Set([p.name, [p.housenumber, p.street].filter(Boolean).join(' '),
        p.district, p.city, p.state, p.postcode, p.country].filter(Boolean))].join(', '),
      lat, lng, isLocal: false }];
  });
  if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');
  if (cache.size >= 50) cache.delete(cache.keys().next().value);
  cache.set(key, { time: Date.now(), places });
  return places;
}
