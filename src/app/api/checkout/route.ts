import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { checkoutSchema, priceCart, newCode } from '@/lib/order';
import { createPix, createRedirectCheckout, pixGateway, cardGateway, nupayEnabled, startNupay } from '@/lib/pay';
import { SITE } from '@/lib/config';
import { currentCustomer } from '@/lib/customer';

export async function POST(req: Request) {
  const parsed = checkoutSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message ?? 'Dados inválidos' }, { status: 400 });
  const d = parsed.data;
  const gw = d.method === 'pix' ? await pixGateway() : d.method === 'nupay' ? ((await nupayEnabled()) ? 'nupay' : null) : await cardGateway();
  if (!gw) return NextResponse.json({ error: `${d.method === 'pix' ? 'Pix' : d.method === 'nupay' ? 'NuPay' : 'Cartão'} indisponível no momento. Escolha outra forma de pagamento ou fale conosco no WhatsApp.` }, { status: 400 });
  let orderId: number | null = null;
  try {
    const c = await priceCart(d);
    const code = newCode();
    // Cliente logado: guarda o endereço/CPF na conta para a próxima compra
    const me = await currentCustomer().catch(() => null);
    if (me) await db.customer.update({ where: { id: me.id }, data: { cpf: d.cpf.replace(/\D/g, ''), cep: d.cep.replace(/\D/g, ''), street: d.street, number: d.number, complement: d.complement || null, district: d.district, city: d.city, state: d.state.toUpperCase(), phone: me.phone || d.phone.replace(/\D/g, '') } }).catch(() => {});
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
    if (gw === 'nupay') return NextResponse.json({ code, url: await startNupay(order.id, SITE.url) });
    if (gw === 'sicoob' || gw === 'nubank' || (d.method === 'pix' && gw === 'mercadopago')) {
      const pix = await createPix(gw, code, c.total, payer, SITE.url);
      await db.order.update({ where: { id: order.id }, data: { gateway: pix.gateway, pixTxid: pix.txid, pixCode: pix.code, pixQr: pix.qr, pixExpiresAt: pix.expiresAt } });
      return NextResponse.json({ code, url: `/pedido/${code}/` });
    }
    const ext = await createRedirectCheckout(gw as 'mercadopago' | 'infinitepay', code, c.total, c.lines.reduce((t, l) => t + l.qty, 0), payer, SITE.url);
    await db.order.update({ where: { id: order.id }, data: { gateway: gw, mpPreference: ext.ref } });
    return NextResponse.json({ code, url: ext.url });
  } catch (e: any) {
    console.error('[checkout]', e);
    const gatewayErr = /Mercado Pago|Sicoob|InfinitePay|NuPay|gateway|timeout/i.test(e.message ?? '');
    if (orderId) await db.order.update({ where: { id: orderId }, data: { status: 'cancelado', notes: `Falha ao gerar pagamento: ${String(e.message).slice(0, 300)}` } });
    return NextResponse.json({ error: gatewayErr ? 'Não conseguimos gerar o pagamento agora. Tente de novo ou fale conosco no WhatsApp.' : e.message }, { status: 400 });
  }
}
