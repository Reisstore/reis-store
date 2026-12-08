'use client';
import { useRef } from 'react';
import ProductCard from './ProductCard';
import { ChevronL, ChevronR } from './icons';
import type { Card } from '@/lib/catalog';
export default function ProductCarousel({ items }: { items: Card[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const go = (d: number) => { const el = ref.current; if (el) el.scrollBy({ left: d * el.clientWidth, behavior: 'smooth' }); };
  return (
    <div className="relative">
      <div ref={ref} className="scrollbar-none -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-[14px] overflow-x-auto px-4 md:mx-0 md:scroll-px-0 md:px-0">
        {items.map((p) => (
          <div key={p.handle} className="w-[46%] shrink-0 snap-start md:w-[calc((100%-42px)/4)]"><ProductCard p={p} boxed /></div>
        ))}
      </div>
      <button onClick={() => go(-1)} className="absolute -left-[42px] top-1/2 hidden -translate-y-1/2 p-2 md:block" aria-label="Anterior"><ChevronL size={22} /></button>
      <button onClick={() => go(1)} className="absolute -right-[42px] top-1/2 hidden -translate-y-1/2 p-2 md:block" aria-label="Próximo"><ChevronR size={22} /></button>
    </div>
  );
}
