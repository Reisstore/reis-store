// Frete: cotação em tempo real no SuperFrete, agrupando os itens por origem (estoque próprio x drop).
// Se o SuperFrete não estiver configurado ou falhar, usa a tabela fixa por região (Configurações).
import { getSettings, n } from './settings';
import { findZone, ORIGIN } from './localZones';
import { geocode, roadKm } from './geo';

export type ShipItem = { qty: number; fulfillment: string; weightKg?: number | null; kind: 'calcado' | 'roupa' };
export type ShipOption = { id: string; name: string; company: string; price: number; originalPrice: number; days: number; free: boolean; source: 'superfrete' | 'tabela' | 'local' | 'retirada'; km?: number; exact?: boolean };
export type ShipAddress = { street?: string; number?: string; district?: string; city?: string; state?: string };

const SF_URL = process.env.SUPERFRETE_URL ?? 'https://api.superfrete.com';
export const sfToken = (s: Record<string, string>) => (process.env.SUPERFRETE_TOKEN || s.superfrete_token || '').replace(/^\s*Bearer\s+/i, '').replace(/\s+/g, '');

export function regionFromCep(cep: string): string | null {
  const c = cep.replace(/\D/g, '');
  if (c.length !== 8) return null;
  const v = Number(c.slice(0, 5));
  if (v < 40000) return 'sudeste';
  if (v < 66000) return 'nordeste';
  if (v < 70000) return 'norte';
  if (v < 77000) return 'centro_oeste';
  if (v < 78000) return 'norte'; // TO
  if (v < 80000) return 'centro_oeste';
  return 'sul';
}

async function superfrete(from: string, to: string, items: ShipItem[], services: string, value: number, s: Record<string, string>) {
  const products = items.map((i) => {
    const [h, w, l] = (i.kind === 'calcado' ? s.dims_calcado : s.dims_roupa).split('x').map(Number);
    return { quantity: i.qty, weight: i.weightKg ?? n(i.kind === 'calcado' ? s.peso_calcado : s.peso_roupa), height: h, width: w, length: l };
  });
  const r = await fetch(`${SF_URL}/api/v0/calculator`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${sfToken(s)}`,
      'User-Agent': `Reis Store 1.0 (${process.env.CONTATO_EMAIL ?? 'reisstoremg@gmail.com'})`,
      accept: 'application/json', 'content-type': 'application/json',
    },
    body: JSON.stringify({ from: { postal_code: from }, to: { postal_code: to }, services, options: { own_hand: false, receipt: false, insurance_value: value, use_insurance_value: false }, products }),
    signal: AbortSignal.timeout(8000), cache: 'no-store',
  });
  if (!r.ok) throw new Error(`SuperFrete ${r.status}: ${(await r.text()).slice(0, 200)}`);
  const data = (await r.json()) as any[];
  return data
    .filter((o) => !o.error && o.price != null && !o.has_error)
    .map((o) => ({ id: String(o.id), name: String(o.name), company: String(o.company?.name ?? o.name), price: Number(o.price), days: Number(o.delivery_time ?? o.delivery_range?.max ?? 0), raw: o }));
}

/** O CEP está na área de entrega própria? Aceita faixas (37584000-37584999) ou começo do CEP (37584), um por linha ou separados por vírgula. */
export function inLocalArea(cep: string, rules: string) {
  const c = cep.replace(/\D/g, '');
  if (c.length !== 8) return false;
  return rules.split(/[\n,;]+/).map((r) => r.trim()).filter(Boolean).some((r) => {
    const m = r.replace(/[^\d-]/g, '').match(/^(\d{5,8})-(\d{5,8})$/);
    if (m) { const a = Number(m[1].padEnd(8, '0')), b = Number(m[2].padEnd(8, '9')), v = Number(c); return v >= a && v <= b; }
    const pre = r.replace(/\D/g, '');
    return pre.length >= 3 && c.startsWith(pre);
  });
}

/** Frete da entrega própria: R$ por km × distância da cidade até a loja. */
export const localPrice = (km: number, s: Record<string, string>) => Math.round(km * n(s.entrega_local_preco_km || '1') * 100) / 100;

export type LocalInfo = { city: string; km: number; near: boolean; freeMin: number; minOrder: number; price: number; days: number; eligible: boolean; missingFree: number; missingMin: number };
/** Entrega própria para este CEP e subtotal (null = fora da área ou desligada). */
export function localInfo(cep: string, subtotal: number, s: Record<string, string>): LocalInfo | null {
  subtotal = Math.round(subtotal * 100) / 100;
  if (s.entrega_local_ativa !== '1') return null;
  const to = cep.replace(/\D/g, '');
  const z = findZone(to) ?? (inLocalArea(to, s.entrega_local_ceps) ? { city: 'sua região', km: 0 } : null);
  if (!z) return null;
  const near = z.km <= n(s.entrega_local_raio || '20');
  const freeMin = n(s.entrega_local_gratis_min);
  const minOrder = near ? 0 : n(s.entrega_local_min_longe);
  const r2 = (v: number) => Math.max(0, Math.round(v * 100) / 100);
  const free = freeMin > 0 && subtotal >= freeMin;
  return {
    city: z.city, km: z.km, near, freeMin, minOrder,
    price: free ? 0 : localPrice(z.km, s),
    days: Math.max(0, n(s.entrega_local_prazo || '3')),
    eligible: subtotal >= minOrder, missingFree: freeMin > 0 ? r2(freeMin - subtotal) : 0, missingMin: r2(minOrder - subtotal),
  };
}

export async function quoteShipping(cep: string, items: ShipItem[], subtotal: number, addr?: ShipAddress): Promise<ShipOption[]> {
  const s = await getSettings();
  const to = cep.replace(/\D/g, '');
  const region = regionFromCep(to);
  if (!region || !items.length) return [];
  subtotal = Math.round(subtotal * 100) / 100; // evita 249,89999 por soma de centavos
  const freeMin = n(s.frete_gratis_min);
  const allOwnItems = items.every((i) => i.fulfillment !== 'drop');
  const liFree = allOwnItems ? localInfo(to, subtotal, s) : null;
  // Atingiu o valor (>=): TODAS as opções ficam grátis (PAC, SEDEX, Jadlog...).
  // Nas cidades da entrega própria vale o valor de grátis local, quando ele é menor.
  const free = (freeMin > 0 && subtotal >= freeMin) || (!!liFree && liFree.freeMin > 0 && subtotal >= liFree.freeMin);

  const groups = new Map<string, { from: string; extra: number; items: ShipItem[] }>();
  for (const it of items) {
    const drop = it.fulfillment === 'drop' && s.origem_drop_cep;
    const from = (drop ? s.origem_drop_cep : s.origem_cep).replace(/\D/g, '');
    const key = drop ? 'drop' : 'proprio';
    if (!groups.has(key)) groups.set(key, { from, extra: n(drop ? s.frete_drop_prazo_extra : s.frete_prazo_extra), items: [] });
    groups.get(key)!.items.push(it);
  }

  let opts: ShipOption[] = [];
  if (sfToken(s) && [...groups.values()].every((g) => g.from.length === 8)) {
    try {
      // uma cotação por origem; só oferece serviços disponíveis em todas, somando preço e usando o maior prazo
      const perGroup = await Promise.all([...groups.values()].map(async (g) => ({ g, list: await superfrete(g.from, to, g.items, s.frete_servicos, subtotal, s) })));
      const ids = perGroup.reduce<string[] | null>((acc, { list }) => { const l = list.map((o) => o.id); return acc ? acc.filter((x) => l.includes(x)) : l; }, null) ?? [];
      opts = ids.map((id) => {
        const parts = perGroup.map(({ g, list }) => ({ g, o: list.find((x) => x.id === id)! }));
        const price = Math.round(parts.reduce((t, p) => t + p.o.price, 0) * 100) / 100;
        return { id, name: parts[0].o.name, company: parts[0].o.company, price, originalPrice: price, days: Math.max(...parts.map((p) => p.o.days + p.g.extra)), free: false, source: 'superfrete' as const };
      });
    } catch (e) {
      console.error('[frete] SuperFrete falhou, usando tabela:', (e as Error).message);
    }
  }
  if (!opts.length) {
    const base = n((s as any)[`frete_fixo_${region}`]) || 24.9;
    opts = [{ id: 'tabela', name: 'Entrega padrão', company: 'Correios/Jadlog', price: base, originalPrice: base, days: region === 'sudeste' ? 7 : 12, free: false, source: 'tabela' }];
  }
  opts.sort((a, b) => a.price - b.price);
  if (free) opts = opts.map((o) => ({ ...o, price: 0, free: true })); // frete grátis em todas as opções

  // Entrega própria e retirada: só quando tudo sai do estoque próprio (drop é enviado pelo fornecedor)
  const allOwn = items.every((i) => i.fulfillment !== 'drop');
  const extra: ShipOption[] = [];
  const li = allOwn ? localInfo(to, subtotal, s) : null;
  if (li && li.eligible) {
    // Distância até o endereço exato (rua/número); sem endereço ou se o mapa não achar, usa o centro da cidade.
    let km = li.km, exact = false;
    const zone = findZone(to);
    if (zone && addr?.street && zone.km > 0) {
      const o = (s.entrega_local_origem || '').split(',').map(Number);
      const origin = o.length === 2 && o.every((x) => isFinite(x) && x !== 0) ? { lat: o[0], lon: o[1] } : ORIGIN;
      const pt = await geocode({ street: addr.street, number: addr.number, district: addr.district, city: zone.city, state: 'MG' }, zone);
      const rk = pt ? await roadKm(origin, pt) : null;
      if (rk != null && rk <= zone.km + 25) { km = Math.ceil(rk); exact = true; }
    }
    const base = localPrice(km, s);
    const price = li.price === 0 ? 0 : base; // li.price 0 = atingiu o grátis (ou Congonhal)
    extra.push({ id: 'local', name: `${s.entrega_local_nome || 'Entrega própria'} · ${li.city}`, company: 'Reis Store', price, originalPrice: base, days: li.days, free: price === 0, source: 'local', km, exact });
  }
  // retirada: só para quem está na área da entrega própria (se houver lista de CEPs); sem lista, aparece para todos
  if (allOwn && s.retirada_ativa === '1' && s.retirada_endereco && (s.entrega_local_ativa !== '1' || !!localInfo(to, subtotal, s))) {
    extra.push({ id: 'retirada', name: `Retirar pessoalmente: ${s.retirada_endereco}`, company: 'Reis Store', price: 0, originalPrice: 0, days: Math.max(0, n(s.retirada_prazo)), free: true, source: 'retirada' });
  }
  return [...extra, ...opts];
}
