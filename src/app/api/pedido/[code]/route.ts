import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { refreshPix } from '@/lib/pay';
export const dynamic = 'force-dynamic';
// Consultado pela página do pedido a cada poucos segundos enquanto o Pix está pendente.
export async function GET(_: Request, { params }: { params: { code: string } }) {
  const o = await db.order.findUnique({ where: { code: params.code }, select: { id: true, status: true, pixTxid: true, gateway: true, updatedAt: true } });
  if (!o) return NextResponse.json({ error: 'não encontrado' }, { status: 404 });
  if (o.status === 'pendente' && (o.pixTxid || o.gateway === 'infinitepay' || o.gateway === 'nupay')) {
    try { await refreshPix(o.id); } catch (e) { console.error('[pix status]', (e as Error).message); }
  }
  const now = await db.order.findUnique({ where: { id: o.id }, select: { status: true } });
  return NextResponse.json({ status: now?.status });
}
