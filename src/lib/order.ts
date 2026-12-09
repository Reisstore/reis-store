import { z } from 'zod';
import { db } from './db';
import { num } from './money';
import { payDiscounts } from './discounts';
import { quoteShipping, type ShipItem } from './shipping';
import { getSettings, n } from './settings';

export const checkoutSchema = z.object({
  items: z.array(z.object({ variantId: z.number().int(), qty: z.number().int().min(1).max(10) })).min(1).max(30),
  method: z.enum(['pix', 'cartao', 'nupay']),
  shippingId: z.string().min(1),
  coupon: z.string().max(40).optional(),
  name: z.string().min(3).max(120),
  email: z.string().email(),
  phone: z.string().min(10).max(20),
  cpf: z.string().refine(validCpf, 'CPF inválido'),
  cep: z.string().regex(/^\d{5}-?\d{3}$/, 'CEP inválido'),
  street: z.string().min(2), number: z.string().min(1), complement: z.string().optional(),
  district: z.string().min(2), city: z.string().min(2), state: z.string().length(2),
});
export type CheckoutInput = z.infer<typeof checkoutSchema>;

export function validCpf(v: string) {
  const c = v.replace(/\D/g, '');
  if (c.length !== 11 || /^(\d)\1+$/.test(c)) return false;
  const d = (k: number) => { let s = 0; for (let i = 0; i < k; i++) s += +c[i] * (k + 1 - i); const r = (s * 10) % 11; return r === 10 ? 0 : r; };
  return d(9) === +c[9] && d(10) === +c[10];
}

const r2 = (v: number) => Math.round(v * 100) / 100;

/** Carrega os itens do carrinho do banco (preço/estoque reais). */
export async function loadLines(items: { variantId: number; qty: number }[]) {
  const variants = await db.variant.findMany({
    where: { id: { in: items.map((i) => i.variantId) } },
    include: { product: { include: { categories: { include: { category: true } } } } },
  });
  return items.map((i) => {
    const v = variants.find((x) => x.id === i.variantId);
    if (!v || !v.product.published) throw new Error('Um produto da sacola não está mais disponível. Atualize sua sacola.');
    if (v.stock !== null && v.stock < i.qty) throw new Error(`${v.product.name} (${v.size}) sem estoque suficiente.`);
    const p = v.product;
    const kind: ShipItem['kind'] = p.categories.some((c) => c.category.path.startsWith('calcados')) ? 'calcado' : 'roupa';
    return { variant: v, product: p, qty: i.qty, unit: num(p.promoPrice ?? p.price), kind };
  });
}
export type Line = Awaited<ReturnType<typeof loadLines>>[number];
export const shipItems = (lines: Line[]): ShipItem[] => lines.map((l) => ({ qty: l.qty, fulfillment: l.product.fulfillment, weightKg: l.product.weightKg, kind: l.kind }));

export async function findCoupon(code: string | undefined, subtotal: number) {
  if (!code?.trim()) return { coupon: null, discount: 0, error: null as string | null };
  const c = await db.coupon.findUnique({ where: { code: code.trim().toUpperCase() } });
  if (!c || !c.active) return { coupon: null, discount: 0, error: 'Cupom inválido' };
  if (c.expiresAt && c.expiresAt < new Date()) return { coupon: null, discount: 0, error: 'Cupom expirado' };
  if (c.maxUses != null && c.uses >= c.maxUses) return { coupon: null, discount: 0, error: 'Cupom esgotado' };
  if (subtotal < num(c.minSubtotal)) return { coupon: null, discount: 0, error: `Cupom válido para compras a partir de R$ ${num(c.minSubtotal).toFixed(2).replace('.', ',')}` };
  const discount = r2(Math.min(subtotal, c.type === 'fixed' ? num(c.value) : (subtotal * num(c.value)) / 100));
  return { coupon: c, discount, error: null };
}

/** Recalcula tudo no servidor: preço, estoque, cupom, desconto Pix e frete. Nunca confia no navegador. */
export async function priceCart(input: Pick<CheckoutInput, 'items' | 'method' | 'cep' | 'shippingId' | 'coupon'> & Partial<Pick<CheckoutInput, 'street' | 'number' | 'district' | 'city' | 'state'>>) {
  const s = await getSettings();
  const lines = await loadLines(input.items);
  const subtotal = r2(lines.reduce((t, l) => t + l.unit * l.qty, 0));
  const cp = await findCoupon(input.coupon, subtotal);
  if (cp.error) throw new Error(cp.error);
  const afterCoupon = r2(subtotal - cp.discount);
  const pd = await payDiscounts();
  const pct = input.method === 'pix' ? pd.pix : input.method === 'nupay' ? pd.nupay : 0;
  const pixDiscount = r2((afterCoupon * pct) / 100); // desconto da forma de pagamento (Pix ou NuPay)
  const options = await quoteShipping(input.cep, shipItems(lines), subtotal, { street: input.street, number: input.number, district: input.district, city: input.city, state: input.state });
  const ship = options.find((o) => o.id === input.shippingId);
  if (!ship) throw new Error('Opção de frete indisponível. Recalcule o frete.');
  const total = r2(afterCoupon - pixDiscount + ship.price);
  return { lines, subtotal, coupon: cp.coupon, couponDiscount: cp.discount, pixDiscount, ship, total, settings: s };
}

export const newCode = () => 'RS' + Date.now().toString(36).toUpperCase().slice(-5) + Math.random().toString(36).slice(2, 5).toUpperCase();
