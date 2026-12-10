import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { currentCustomer } from '@/lib/customer';
export const dynamic = 'force-dynamic';
// Marca o último acesso do cliente logado (chamado uma vez por sessão do navegador).
export async function POST() {
  const me = await currentCustomer();
  if (me) await db.customer.update({ where: { id: me.id }, data: { lastSeenAt: new Date(), visits: { increment: 1 } } });
  return NextResponse.json({ ok: true, logged: !!me });
}
