'use client';
import Link from 'next/link';
import { brl, parcelaTxt, withOff } from '@/lib/money';
import { usePay } from './PayProvider';
import type { Card } from '@/lib/catalog';
// Card igual ao tema Recife: foto 3:4, nome, preço, preço riscado, % OFF, preço no Pix e parcelas.
export default function ProductCard({ p, boxed = false }: { p: Card; boxed?: boolean }) {
  const pay = usePay();
  const price = p.promo ?? p.price;
  const off = p.promo && p.price > p.promo ? Math.round((1 - p.promo / p.price) * 100) : 0;
  return (
    <Link href={`/produtos/${p.handle}/`} className={`group flex h-full flex-col overflow-hidden bg-white ${boxed ? 'rounded-[6px]' : 'rounded-[4px]'}`}>
      <div className="relative aspect-[3/4] overflow-hidden bg-[#e9e9e9]">
        {p.image && <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />}
        {p.image2 && <img src={p.image2} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-0 transition duration-500 group-hover:opacity-100" />}
      </div>
      <div className="flex flex-1 flex-col px-[10px] pb-3 pt-6 text-[13px] md:pt-8">
        <h3 className="line-clamp-2 font-sans text-[13px] font-normal leading-snug md:text-[14px]">{p.name}</h3>
        <div className="mt-1.5 flex flex-wrap items-baseline gap-x-1.5">
          <span className="text-[13px] font-semibold md:text-[14px]">{brl(price)}</span>
          {off > 0 && <span className="text-[11px] text-accent">-{off}% OFF</span>}
        </div>
        {off > 0 && <span className="text-[12px] text-neutral-500 line-through">{brl(p.price)}</span>}
        {pay.pix > 0 && <span className="mt-1 text-[12px] text-neutral-800"><b className="font-semibold">{brl(withOff(price, pay.pix))}</b> no Pix</span>}
        <span className="mt-0.5 text-[11px] text-accent md:text-[12px]">{parcelaTxt(price)}</span>
      </div>
    </Link>
  );
}
