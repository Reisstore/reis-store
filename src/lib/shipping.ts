// Frete: cotação em tempo real no SuperFrete, agrupando os itens por origem (estoque próprio x drop).
// Se o SuperFrete não estiver configurado ou falhar, usa a tabela fixa por região (Configurações).
import { getSettings, n } from './settings';

export type ShipItem = { qty: number; fulfillment: string; weightKg?: number | null; kind: 'calcado' | 'roupa' };
export type ShipOption = { id: string; name: string; company: string; price: number; originalPrice: number; days: number; free: boolean; source: 'superfrete' | 'tabela' };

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

export async function quoteShipping(cep: string, items: ShipItem[], subtotal: number): Promise<ShipOption[]> {
  const s = await getSettings();
  const to = cep.replace(/\D/g, '');
  const region = regionFromCep(to);
  if (!region || !items.length) return [];
  const freeMin = n(s.frete_gratis_min);
  const free = freeMin > 0 && subtotal >= freeMin;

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
  if (free) opts[0] = { ...opts[0], price: 0, free: true }; // frete grátis na opção mais barata
  return opts;
}
