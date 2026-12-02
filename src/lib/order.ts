import { z } from 'zod';
import { db } from './db';
import { num, PIX_DESCONTO } from './money';
import { shippingFor } from './shipping';

export const checkoutSchema = z.object({
  items: z.array(z.object({ variantId: z.number().int(), qty: z.number().int().min(1).max(10) })).min(1).max(30),
  method: z.enum(['pix', 'cartao']),
  name: z.string().min(3).max(120),
  email: z.string().email(),
  phone: z.string().min(10).max(20),
  cpf: z.string().refine(validCpf, 'CPF inválido'),
  cep: z.string().regex(/^\d{5}-?\d{3}$/),
  street: z.string().min(2), number: z.string().min(1), complement: z.string().optional(),
  district: z.string().min(2), city: z.string().min(2), state: z.string().length(2),
});
export type CheckoutInput = z.infer<typeof checkoutSchema>;

export function validCpf(v: string) {
  const c = v.replace(/\D/g, '');
  if (c.length !== 11 || /^(\d)\1+$/.test(c)) return false;
  const d = (n: number) => { let s = 0; for (let i = 0; i < n; i++) s += +c[i] * (n + 1 - i); const r = (s * 10) % 11; return r === 10 ? 0 : r; };
  return d(9) === +c[9] && d(10) === +c[10];
}

/** Recalcula tudo no servidor: preço, estoque, frete e desconto Pix. Nunca confia no navegador. */
export async function priceCart(items: { variantId: number; qty: number }[], method: 'pix' | 'cartao', cep: string) {
  const variants = await db.variant.findMany({ where: { id: { in: items.map((i) => i.variantId) } }, include: { product: true } });
  const lines = items.map((i) => {
    const v = variants.find((x) => x.id === i.variantId);
    if (!v || !v.product.published) throw new Error('Produto indisponível. Atualize sua sacola.');
    if (v.stock !== null && v.stock < i.qty) throw new Error(`${v.product.name} (${v.size}) sem estoque suficiente.`);
    const unit = num(v.product.promoPrice ?? v.product.price);
    return { variant: v, qty: i.qty, unit, payUnit: unit, name: v.product.name, size: v.size, image: v.product.images[0] ?? null, productId: v.productId };
  });
  const subtotal = lines.reduce((s, l) => s + l.unit * l.qty, 0);
  const ship = shippingFor(cep, subtotal);
  if (!ship) throw new Error('CEP inválido');
  // desconto Pix aplicado por item (arredondado), para o total bater centavo a centavo com o Mercado Pago
  for (const l of lines) l.payUnit = method === 'pix' ? Math.round(l.unit * (100 - PIX_DESCONTO)) / 100 : l.unit;
  const paid = lines.reduce((s, l) => s + l.payUnit * l.qty, 0);
  const discount = Math.round((subtotal - paid) * 100) / 100;
  const total = Math.round((subtotal - discount + ship.price) * 100) / 100;
  return { lines, subtotal, discount, shipping: ship.price, total, ship };
}

export const newCode = () => 'RS' + Date.now().toString(36).toUpperCase().slice(-5) + Math.random().toString(36).slice(2, 5).toUpperCase();
