import test from 'node:test';
import assert from 'node:assert/strict';
import { LOCAL_PLACES, rankPlaces, searchMorePlaces } from './locationSearch.js';

const origin = { lat: 8.9594, lng: 77.3152 };
const lookup = (query, options) => rankPlaces(LOCAL_PLACES, query, origin, options);

test('exact destination names outrank nearby landmarks and airports', () => {
  assert.equal(lookup('Madurai')[0].label, 'Madurai');
  assert.equal(lookup('airport madurai')[0].label, 'Madurai Airport (IXM)');
});

test('alternative city names, Tamil, whitespace, and typos match', () => {
  assert.equal(lookup('Thiruvananthapuram')[0].label, 'Trivandrum');
  assert.equal(lookup('மதுரை')[0].label, 'Madurai');
  assert.equal(lookup('  MADURAI   airport ')[0].label, 'Madurai Airport (IXM)');
  assert.equal(lookup('Maduria')[0].label, 'Madurai');
  assert.equal(lookup('Kutralam')[0].label, 'Courtallam Main Falls');
});

test('unknown queries do not show unrelated local suggestions', () => {
  assert.deepEqual(lookup('London Bridge'), []);
  assert.ok(lookup('').length > 0);
});

test('pickup is excluded and duplicate names in other towns survive', () => {
  assert.ok(lookup('', { exclude: 'Tenkasi' }).every((p) => p.label !== 'Tenkasi'));
  const p = { id: 'a', label: 'Central Hospital', address: 'Tenkasi', ...origin };
  const results = rankPlaces([p, { ...p, id: 'b', lat: p.lat + 0.001 },
    { ...p, id: 'c', lat: p.lat + 1 }, { ...p, id: 'bad', lat: NaN }], 'hospital', origin);
  assert.deepEqual(results.map((r) => r.id), ['a', 'c']);
});

const feature = (overrides = {}) => ({
  properties: { name: 'Test Hospital', countrycode: 'IN', osm_type: 'N', osm_id: 42,
    city: 'Tenkasi', state: 'Tamil Nadu', ...overrides },
  geometry: { type: 'Point', coordinates: [77.3152, 8.9594] },
});

test('online searches encode queries, filter countries and cache successful results', async () => {
  let calls = 0;
  const fetcher = async (url) => {
    calls++;
    const parsed = new URL(url);
    assert.equal(parsed.searchParams.get('q'), 'Hospital & Clinic');
    assert.equal(parsed.searchParams.get('countrycode'), 'IN');
    return { ok: true, json: async () => ({ features: [feature(), feature({ countrycode: 'DE' }),
      { ...feature(), geometry: null }] }) };
  };
  const places = await searchMorePlaces('Hospital & Clinic', origin, undefined, fetcher);
  assert.equal(places.length, 1);
  assert.equal(places[0].lat, 8.9594);
  assert.ok(places[0].address.includes('Tamil Nadu'));
  await searchMorePlaces('Hospital & Clinic', origin, undefined, fetcher);
  assert.equal(calls, 1);
});

test('failed and malformed responses are retryable', async () => {
  await assert.rejects(searchMorePlaces('Failure', origin, undefined, async () => ({ ok: false })));
  await assert.rejects(searchMorePlaces('Malformed', origin, undefined,
    async () => ({ ok: true, json: async () => ({}) })));
  const retry = await searchMorePlaces('Failure', origin, undefined,
    async () => ({ ok: true, json: async () => ({ features: [feature()] }) }));
  assert.equal(retry.length, 1);
});

test('cancelled responses cannot populate the result cache', async () => {
  const controller = new AbortController();
  await assert.rejects(searchMorePlaces('Cancelled search', origin, controller.signal, async () => {
    controller.abort();
    return { ok: true, json: async () => ({ features: [feature()] }) };
  }), { name: 'AbortError' });
  let calls = 0;
  await searchMorePlaces('Cancelled search', origin, undefined, async () => {
    calls++;
    return { ok: true, json: async () => ({ features: [] }) };
  });
  assert.equal(calls, 1);
});
