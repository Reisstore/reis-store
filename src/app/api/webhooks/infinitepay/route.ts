import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { refreshInfinitePay } from '@/lib/pay';
// A InfinitePay não assina o webhook: usamos só o order_nsu para achar o pedido e confirmamos em /payment_check.
export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  const code = String(b.order_nsu ?? '');
  if (!code) return NextResponse.json({ ok: true });
  const o = await db.order.findUnique({ where: { code } });
  if (o) await refreshInfinitePay(o.id, { transaction_nsu: b.transaction_nsu ? String(b.transaction_nsu) : null, slug: b.invoice_slug ? String(b.invoice_slug) : null }).catch((e) => console.error('[infinitepay webhook]', e.message));
  return NextResponse.json({ ok: true });
}
