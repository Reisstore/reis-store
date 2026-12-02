import Link from 'next/link';
import { brl, pixPrice } from '@/lib/money';
import type { Card } from '@/lib/catalog';
export default function ProductCard({ p }: { p: Card }) {
  const price = p.promo ?? p.price;
  const off = p.promo && p.price > p.promo ? Math.round((1 - p.promo / p.price) * 100) : 0;
  return (
    <Link href={`/produtos/${p.handle}/`} className="group block">
      <div className="relative aspect-square overflow-hidden rounded-xl bg-panel">
        {p.image && <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />}
        {off > 0 && <span className="absolute left-2 top-2 rounded-full bg-black px-2.5 py-1 text-xs font-extrabold text-white">-{off}%</span>}
      </div>
      <div className="pt-3">
        <h3 className="line-clamp-2 min-h-[2.5rem] text-sm font-semibold leading-snug">{p.name}</h3>
        <div className="mt-1 flex items-baseline gap-2">
          {off > 0 && <span className="text-xs text-mute line-through">{brl(p.price)}</span>}
          <span className="text-base font-extrabold">{brl(price)}</span>
        </div>
        <p className="text-xs font-bold text-gold">{brl(pixPrice(price))} no Pix</p>
        <p className="text-[11px] text-mute">ou 12x de {brl(price / 12)}</p>
      </div>
    </Link>
  );
}
