import { NextResponse } from 'next/server';
import crypto from 'node:crypto';
import { db } from '@/lib/db';
import { getPayment } from '@/lib/mercadopago';

// Verifica a assinatura x-signature do Mercado Pago (se MP_WEBHOOK_SECRET estiver configurado)
function validSignature(req: Request, dataId: string) {
  const secret = process.env.MP_WEBHOOK_SECRET;
  if (!secret) return true;
  const sig = req.headers.get('x-signature') ?? '';
  const reqId = req.headers.get('x-request-id') ?? '';
  const parts = Object.fromEntries(sig.split(',').map((p) => p.trim().split('=') as [string, string]));
  const manifest = `id:${dataId.toLowerCase()};request-id:${reqId};ts:${parts.ts};`;
  const h = crypto.createHmac('sha256', secret).update(manifest).digest('hex');
  return parts.v1 && crypto.timingSafeEqual(Buffer.from(h), Buffer.from(parts.v1));
}

export async function POST(req: Request) {
  const url = new URL(req.url);
  const body = await req.json().catch(() => ({}));
  const type = body.type ?? url.searchParams.get('type') ?? url.searchParams.get('topic');
  const id = String(body.data?.id ?? url.searchParams.get('data.id') ?? url.searchParams.get('id') ?? '');
  if (type !== 'payment' || !id) return NextResponse.json({ ok: true });
  if (!validSignature(req, id)) return NextResponse.json({ error: 'assinatura' }, { status: 401 });

  const pay = await getPayment(id);
  const order = await db.order.findUnique({ where: { code: pay.external_reference }, include: { items: true } });
  if (!order) return NextResponse.json({ ok: true });

  if (pay.status === 'approved' && order.status === 'pendente') {
    if (Math.abs(pay.transaction_amount - Number(order.total)) > 0.05) {
      await db.order.update({ where: { id: order.id }, data: { mpPaymentId: id, notes: `ATENÇÃO: valor pago ${pay.transaction_amount} difere do total` } });
      return NextResponse.json({ ok: true });
    }
    await db.$transaction([
      db.order.update({ where: { id: order.id }, data: { status: 'pago', mpPaymentId: id } }),
      ...order.items.filter((i) => i.variantId).map((i) =>
        db.variant.updateMany({ where: { id: i.variantId!, stock: { not: null } }, data: { stock: { decrement: i.qty } } })),
    ]);
  } else if (['rejected', 'cancelled'].includes(pay.status) && order.status === 'pendente') {
    await db.order.update({ where: { id: order.id }, data: { status: 'cancelado', mpPaymentId: id } });
  }
  return NextResponse.json({ ok: true });
}
