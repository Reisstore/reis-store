import { NextResponse } from 'next/server';
import crypto from 'node:crypto';
import { db } from '@/lib/db';
import { mpGetPayment } from '@/lib/pay/mercadopago';
import { markPaid } from '@/lib/pay';

// Verifica a assinatura x-signature do Mercado Pago (se MP_WEBHOOK_SECRET estiver configurado)
function validSignature(req: Request, dataId: string) {
  const secret = process.env.MP_WEBHOOK_SECRET;
  if (!secret) return true;
  const sig = req.headers.get('x-signature') ?? '';
  const reqId = req.headers.get('x-request-id') ?? '';
  const parts = Object.fromEntries(sig.split(',').map((p) => p.trim().split('=') as [string, string]));
  if (!parts.v1 || !parts.ts) return false;
  const h = crypto.createHmac('sha256', secret).update(`id:${dataId.toLowerCase()};request-id:${reqId};ts:${parts.ts};`).digest('hex');
  return h.length === parts.v1.length && crypto.timingSafeEqual(Buffer.from(h), Buffer.from(parts.v1));
}

export async function POST(req: Request) {
  const url = new URL(req.url);
  const body = await req.json().catch(() => ({}));
  const type = body.type ?? url.searchParams.get('type') ?? url.searchParams.get('topic');
  const id = String(body.data?.id ?? url.searchParams.get('data.id') ?? url.searchParams.get('id') ?? '');
  if (type !== 'payment' || !id) return NextResponse.json({ ok: true });
  if (!validSignature(req, id)) return NextResponse.json({ error: 'assinatura' }, { status: 401 });

  // a fonte da verdade é a consulta na API do MP, não o corpo do webhook
  const pay = await mpGetPayment(id);
  const order = await db.order.findUnique({ where: { code: pay.external_reference } });
  if (!order || order.status !== 'pendente') return NextResponse.json({ ok: true });

  if (pay.status === 'approved') {
    if (Math.abs(pay.transaction_amount - Number(order.total)) > 0.01) {
      await db.order.update({ where: { id: order.id }, data: { mpPaymentId: id, notes: `ATENÇÃO: valor pago ${pay.transaction_amount} difere do total ${order.total}` } });
    } else {
      await markPaid(order.id, id);
    }
  } else if (['rejected', 'cancelled'].includes(pay.status) && order.payMethod === 'pix') {
    await db.order.update({ where: { id: order.id }, data: { status: 'cancelado', mpPaymentId: id } });
  }
  return NextResponse.json({ ok: true });
}
