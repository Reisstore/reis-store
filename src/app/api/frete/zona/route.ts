import { NextResponse } from 'next/server';
import { getSettings, n } from '@/lib/settings';
import { localInfo } from '@/lib/shipping';
export const dynamic = 'force-dynamic';
// Info rápida (sem cotar transportadora) para os avisos de "faltam R$ X para frete grátis".
export async function GET(req: Request) {
  const u = new URL(req.url);
  const cep = u.searchParams.get('cep') ?? '';
  const subtotal = Number(u.searchParams.get('subtotal') ?? 0) || 0;
  const s = await getSettings();
  return NextResponse.json({ freeMin: n(s.frete_gratis_min), localOn: s.entrega_local_ativa === '1', localFreeMin: n(s.entrega_local_gratis_min), local: localInfo(cep, subtotal, s) });
}
