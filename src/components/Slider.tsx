'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
type Slide = { desktop: string; mobile: string; href: string; alt: string };
export default function Slider({ slides }: { slides: Slide[] }) {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % slides.length), 6000); return () => clearInterval(t); }, [slides.length]);
  return (
    <section className="relative overflow-hidden bg-black" aria-roledescription="carrossel">
      <div className="flex transition-transform duration-700 ease-out" style={{ transform: `translateX(-${i * 100}%)` }}>
        {slides.map((s, k) => (
          <Link key={k} href={s.href} className="w-full shrink-0" aria-hidden={k !== i} tabIndex={k === i ? 0 : -1}>
            <picture>
              <source media="(min-width: 768px)" srcSet={s.desktop} />
              <img src={s.mobile} alt={s.alt} className="block h-auto w-full" fetchPriority={k === 0 ? 'high' : 'auto'} loading={k === 0 ? 'eager' : 'lazy'} />
            </picture>
          </Link>
        ))}
      </div>
      <div className="absolute bottom-4 left-0 right-0 flex items-center justify-center gap-2.5">
        {slides.map((_, k) => <button key={k} onClick={() => setI(k)} className={`h-[9px] rounded-full transition-all ${k === i ? 'w-[26px] bg-black' : 'w-[9px] border-[1.5px] border-black bg-transparent'}`} aria-label={`Banner ${k + 1}`} />)}
      </div>
    </section>
  );
}
