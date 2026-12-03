import { NextResponse } from 'next/server';
import { loadLines, shipItems } from '@/lib/order';
import { quoteShipping } from '@/lib/shipping';
export async function POST(req: Request) {
  try {
    const { cep, items } = await req.json();
    const lines = await loadLines((items ?? []).map((i: any) => ({ variantId: Number(i.variantId), qty: Number(i.qty) })));
    const subtotal = lines.reduce((t, l) => t + l.unit * l.qty, 0);
    const options = await quoteShipping(String(cep ?? ''), shipItems(lines), subtotal);
    if (!options.length) return NextResponse.json({ error: 'CEP inválido' }, { status: 400 });
    return NextResponse.json({ options });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}
