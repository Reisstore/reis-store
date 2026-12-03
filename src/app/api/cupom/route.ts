import { NextResponse } from 'next/server';
import { findCoupon } from '@/lib/order';
export async function POST(req: Request) {
  const { code, subtotal } = await req.json();
  const r = await findCoupon(String(code ?? ''), Number(subtotal ?? 0));
  if (r.error) return NextResponse.json({ error: r.error }, { status: 400 });
  return NextResponse.json({ code: r.coupon!.code, discount: r.discount, type: r.coupon!.type, value: Number(r.coupon!.value) });
}
