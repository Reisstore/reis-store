import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { checkoutSchema, priceCart, newCode } from '@/lib/order';
import { createPix, mpCardCheckout, pixGateway, cardEnabled } from '@/lib/pay';
import { SITE } from '@/lib/config';

export async function POST(req: Request) {
  const parsed = checkoutSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message ?? 'Dados inválidos' }, { status: 400 });
  const d = parsed.data;
  if (d.method === 'pix' && !pixGateway()) return NextResponse.json({ error: 'Pix indisponível no momento. Fale conosco no WhatsApp.' }, { status: 400 });
  if (d.method === 'cartao' && !cardEnabled()) return NextResponse.json({ error: 'Cartão indisponível no momento. Fale conosco no WhatsApp.' }, { status: 400 });
  let orderId: number | null = null;
  try {
    const c = await priceCart(d);
    const code = newCode();
    const order = await db.order.create({
      data: {
        code, payMethod: d.method, name: d.name, email: d.email.toLowerCase(), phone: d.phone, cpf: d.cpf.replace(/\D/g, ''),
        cep: d.cep.replace(/\D/g, ''), street: d.street, number: d.number, complement: d.complement, district: d.district, city: d.city, state: d.state.toUpperCase(),
        subtotal: c.subtotal, couponCode: c.coupon?.code, couponDiscount: c.couponDiscount, discount: c.pixDiscount,
        shipping: c.ship.price, shippingService: `${c.ship.company} ${c.ship.name}`.trim(), shippingQuote: c.ship as any, total: c.total,
        items: { create: c.lines.map((l) => ({ productId: l.product.id, variantId: l.variant.id, name: l.product.name, size: l.variant.size, qty: l.qty, unitPrice: l.unit, image: l.product.images[0] ?? null, fulfillment: l.product.fulfillment, supplier: l.product.supplier })) },
      },
    });
    orderId = order.id;
    const payer = { name: d.name, email: d.email, cpf: d.cpf, phone: d.phone };
    if (d.method === 'pix') {
      const pix = await createPix(code, c.total, payer, SITE.url);
      await db.order.update({ where: { id: order.id }, data: { gateway: pix.gateway, pixTxid: pix.txid, pixCode: pix.code, pixQr: pix.qr, pixExpiresAt: pix.expiresAt } });
      return NextResponse.json({ code, url: `/pedido/${code}/` });
    }
    const pref = await mpCardCheckout(code, c.total, c.lines.reduce((t, l) => t + l.qty, 0), payer, SITE.url, Number(process.env.MAX_PARCELAS ?? 12));
    await db.order.update({ where: { id: order.id }, data: { gateway: 'mercadopago', mpPreference: pref.id } });
    return NextResponse.json({ code, url: pref.init_point });
  } catch (e: any) {
    console.error('[checkout]', e);
    const gatewayErr = /Mercado Pago|Sicoob|gateway|timeout/i.test(e.message ?? '');
    if (orderId) await db.order.update({ where: { id: orderId }, data: { status: 'cancelado', notes: `Falha ao gerar pagamento: ${String(e.message).slice(0, 300)}` } });
    return NextResponse.json({ error: gatewayErr ? 'Não conseguimos gerar o pagamento agora. Tente de novo ou fale conosco no WhatsApp.' : e.message }, { status: 400 });
  }
}
