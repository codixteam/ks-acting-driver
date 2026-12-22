export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { q, lat, lon, limit = '12', lang = 'en', countrycode = 'IN' } = req.query;
  if (!q || typeof q !== 'string' || !q.trim()) {
    return res.status(400).json({ error: 'Missing query parameter' });
  }

  const params = new URLSearchParams({ q: q.trim(), limit: String(limit), lang: String(lang), countrycode: String(countrycode) });
  if (lat !== undefined && lon !== undefined) {
    params.set('lat', String(lat));
    params.set('lon', String(lon));
  }

  try {
    const upstream = await fetch(`https://photon.komoot.io/api/?${params.toString()}`, {
      headers: {
        'User-Agent': 'kayesh-acting-driver/1.0 (+https://github.com/codixteam/ks-acting-driver)',
        Accept: 'application/json',
      },
    });

    if (!upstream.ok) {
      return res.status(upstream.status).json({ error: 'Upstream place search failed' });
    }

    const data = await upstream.json();
    res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
    return res.status(200).json(data);
  } catch {
    return res.status(502).json({ error: 'Place search unavailable' });
  }
}
