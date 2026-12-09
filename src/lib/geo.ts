// Distância de estrada até o endereço do cliente (entrega própria).
// Geocodificação: Nominatim (OpenStreetMap). Rota: OSRM. Ambos gratuitos; usamos com cache e tempo limite curto.
// Se algo falhar, quem chama usa a distância até o centro da cidade.
type Pt = { lat: number; lon: number };
const UA = 'ReisStore/1.0 (reisstoremg@gmail.com)';
const cache = new Map<string, Pt | number | null>();

async function get(url: string, ms = 4500) {
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), ms);
  try { const r = await fetch(url, { headers: { 'User-Agent': UA, 'Accept-Language': 'pt-BR' }, signal: ctl.signal, cache: 'no-store' }); return r.ok ? r.json() : null; }
  catch { return null; } finally { clearTimeout(t); }
}
const hav = (a: Pt, b: Pt) => { const R = 6371, p = Math.PI / 180, dl = (b.lat - a.lat) * p, dg = (b.lon - a.lon) * p; const x = Math.sin(dl / 2) ** 2 + Math.cos(a.lat * p) * Math.cos(b.lat * p) * Math.sin(dg / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(x)); };

/** Acha o ponto do endereço; só aceita resultado perto do centro da cidade (evita rua homônima em outro lugar). */
export async function geocode(a: { street?: string; number?: string; district?: string; city: string; state: string; cep?: string }, center: Pt): Promise<Pt | null> {
  const key = `g|${a.street}|${a.number}|${a.district}|${a.city}|${a.state}`.toLowerCase();
  if (cache.has(key)) return cache.get(key) as Pt | null;
  const tries: Record<string, string>[] = [];
  if (a.street) tries.push({ street: `${a.number ? a.number + ' ' : ''}${a.street}`, city: a.city, state: a.state, country: 'Brasil' });
  if (a.street) tries.push({ street: a.street, city: a.city, state: a.state, country: 'Brasil' });
  if (a.district) tries.push({ q: `${a.district}, ${a.city}, ${a.state}, Brasil` });
  let pt: Pt | null = null;
  for (const t of tries) {
    const qs = new URLSearchParams({ ...t, format: 'jsonv2', limit: '3', countrycodes: 'br' });
    const res = await get(`https://nominatim.openstreetmap.org/search?${qs}`);
    const hit = Array.isArray(res) ? res.map((r: any) => ({ lat: Number(r.lat), lon: Number(r.lon) })).find((p: Pt) => hav(p, center) <= 15) : null;
    if (hit) { pt = hit; break; }
  }
  cache.set(key, pt);
  return pt;
}

/** km de carro entre dois pontos (OSRM). */
export async function roadKm(from: Pt, to: Pt): Promise<number | null> {
  const key = `r|${from.lat.toFixed(5)},${from.lon.toFixed(5)}|${to.lat.toFixed(5)},${to.lon.toFixed(5)}`;
  if (cache.has(key)) return cache.get(key) as number | null;
  const d = await get(`https://router.project-osrm.org/route/v1/driving/${from.lon},${from.lat};${to.lon},${to.lat}?overview=false`);
  const km = d?.code === 'Ok' && d.routes?.[0] ? d.routes[0].distance / 1000 : null;
  cache.set(key, km);
  return km;
}
