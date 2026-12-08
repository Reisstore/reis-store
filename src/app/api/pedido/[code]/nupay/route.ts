import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { startNupay, refreshNupay } from '@/lib/pay';
import { SITE } from '@/lib/config';
export const dynamic = 'force-dynamic';
// "Pagar com NuPay" de novo, para quem saiu do app sem concluir. Só para pedidos NuPay ainda pendentes.
export async function POST(_: Request, { params }: { params: { code: string } }) {
  const o = await db.order.findUnique({ where: { code: params.code } });
  if (!o || o.payMethod !== 'nupay') return NextResponse.json({ error: 'Pedido não encontrado' }, { status: 404 });
  if ((await refreshNupay(o.id).catch(() => o.status)) !== 'pendente') return NextResponse.json({ url: `/pedido/${o.code}/` });
  if (o.status !== 'pendente') return NextResponse.json({ url: `/pedido/${o.code}/` });
  try { return NextResponse.json({ url: await startNupay(o.id, SITE.url) }); }
  catch (e: any) { console.error('[nupay retry]', e.message); return NextResponse.json({ error: 'Não conseguimos abrir a NuPay agora. Tente de novo em instantes ou fale conosco no WhatsApp.' }, { status: 400 }); }
}
