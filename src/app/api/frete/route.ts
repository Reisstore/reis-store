import { NextResponse } from 'next/server';
import { loadLines, shipItems } from '@/lib/order';
import { quoteShipping, localInfo } from '@/lib/shipping';
import { getSettings } from '@/lib/settings';
export async function POST(req: Request) {
  try {
    const { cep, items, address } = await req.json();
    const lines = await loadLines((items ?? []).map((i: any) => ({ variantId: Number(i.variantId), qty: Number(i.qty) })));
    const subtotal = lines.reduce((t, l) => t + l.unit * l.qty, 0);
    const options = await quoteShipping(String(cep ?? ''), shipItems(lines), subtotal, address && typeof address === 'object' ? { street: String(address.street ?? '').slice(0, 120), number: String(address.number ?? '').slice(0, 20), district: String(address.district ?? '').slice(0, 80) } : undefined);
    if (!options.length) return NextResponse.json({ error: 'CEP inválido' }, { status: 400 });
    const local = lines.every((l) => l.product.fulfillment !== 'drop') ? localInfo(String(cep ?? ''), subtotal, await getSettings()) : null;
    return NextResponse.json({ options, local });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}
