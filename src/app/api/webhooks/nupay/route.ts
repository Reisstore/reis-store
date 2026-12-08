import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { refreshNupay } from '@/lib/pay';
// A NuPay avisa aqui quando o status muda. Não confiamos no corpo: achamos o pedido e consultamos o status na NuPay.
export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  const psp = String(b.pspReferenceId ?? '');
  if (psp) {
    const o = await db.order.findFirst({ where: { gateway: 'nupay', mpPreference: psp } });
    if (o) await refreshNupay(o.id).catch((e) => console.error('[nupay webhook]', e.message));
  }
  return NextResponse.json({ ok: true });
}
