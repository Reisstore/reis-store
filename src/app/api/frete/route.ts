import { NextResponse } from 'next/server';
import { shippingFor } from '@/lib/shipping';
export async function POST(req: Request) {
  const { cep, subtotal } = await req.json();
  const s = shippingFor(String(cep ?? ''), Number(subtotal ?? 0));
  if (!s) return NextResponse.json({ error: 'CEP inválido' }, { status: 400 });
  return NextResponse.json(s);
}
