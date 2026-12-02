// Frete simples por região a partir do CEP. Valores vêm do .env (ajuste aos valores reais).
const env = (k: string, d: number) => Number(process.env[k] ?? d);
export const FRETE_GRATIS_MIN = env('FRETE_GRATIS_MIN', 399.99);

export function regionFromCep(cep: string): string | null {
  const c = cep.replace(/\D/g, '');
  if (c.length !== 8) return null;
  const n = Number(c.slice(0, 5));
  if (n < 40000) return 'SUDESTE'; // SP, RJ, ES (01000-29999) e MG (30000-39999)
  if (n < 66000) return 'NORDESTE'; // BA, SE, PE, AL, PB, RN, CE, PI, MA (40000-65999)
  if (n < 70000) return 'NORTE'; // PA, AP, AM, RR, AC (66000-69999)
  if (n < 77000) return 'CENTRO_OESTE'; // DF, GO (70000-76999 inclui TO 77000+)
  if (n < 78000) return 'NORTE'; // TO
  if (n < 80000) return 'CENTRO_OESTE'; // MT, MS
  return 'SUL'; // PR, SC, RS
}

export function shippingFor(cep: string, subtotal: number) {
  const region = regionFromCep(cep);
  if (!region) return null;
  const base = env(`FRETE_${region}`, 29.9);
  const free = subtotal >= FRETE_GRATIS_MIN;
  return { region, price: free ? 0 : base, free, prazo: 'Postagem em até 5 dias úteis + prazo dos Correios' };
}
