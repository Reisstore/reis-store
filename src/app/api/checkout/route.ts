import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { checkoutSchema, priceCart, newCode } from '@/lib/order';
import { createPreference } from '@/lib/mercadopago';
import { SITE } from '@/lib/config';

export async function POST(req: Request) {
  const parsed = checkoutSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message ?? 'Dados inválidos' }, { status: 400 });
  const d = parsed.data;
  try {
    const c = await priceCart(d.items, d.method, d.cep);
    const code = newCode();
    const order = await db.order.create({
      data: {
        code, payMethod: d.method, name: d.name, email: d.email, phone: d.phone, cpf: d.cpf.replace(/\D/g, ''),
        cep: d.cep.replace(/\D/g, ''), street: d.street, number: d.number, complement: d.complement, district: d.district, city: d.city, state: d.state.toUpperCase(),
        subtotal: c.subtotal, discount: c.discount, shipping: c.shipping, total: c.total,
        items: { create: c.lines.map((l) => ({ productId: l.productId, variantId: l.variant.id, name: l.name, size: l.size, qty: l.qty, unitPrice: l.unit, image: l.image })) },
      },
    });
    let pref;
    try {
      pref = await createPreference({
      code,
      items: c.lines.map((l) => ({ title: `${l.name} - Tam. ${l.size}`, quantity: l.qty, unit_price: l.payUnit, picture_url: l.image ? SITE.url + l.image : undefined })),
      shipping: c.shipping,
      payer: { name: d.name, email: d.email, phone: d.phone, cpf: d.cpf },
      method: d.method,
      siteUrl: SITE.url,
      });
    } catch (e) {
      await db.order.update({ where: { id: order.id }, data: { status: 'cancelado', notes: 'Falha ao gerar pagamento no Mercado Pago' } });
      throw e;
    }
    await db.order.update({ where: { id: order.id }, data: { mpPreference: pref.id } });
    return NextResponse.json({ code, url: pref.init_point });
  } catch (e: any) {
    console.error('checkout', e);
    return NextResponse.json({ error: e.message?.startsWith('Mercado Pago') || e.message?.includes('MP_ACCESS_TOKEN') ? 'Pagamento indisponível no momento. Fale conosco no WhatsApp.' : e.message }, { status: 400 });
  }
}
