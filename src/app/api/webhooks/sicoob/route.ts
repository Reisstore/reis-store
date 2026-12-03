import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { refreshPix } from '@/lib/pay';
// O Sicoob chama {url}/pix com { pix: [{ txid, valor, endToEndId }] }. Por segurança, não confiamos no corpo:
// para cada txid, consultamos a cobrança direto na API do Sicoob (refreshPix).
async function handle(req: Request) {
  const body = await req.json().catch(() => ({}));
  for (const p of body.pix ?? []) {
    const o = await db.order.findFirst({ where: { pixTxid: String(p.txid ?? '') } });
    if (o) await refreshPix(o.id).catch((e) => console.error('[sicoob webhook]', e.message));
  }
  return NextResponse.json({ ok: true });
}
export const POST = handle;
