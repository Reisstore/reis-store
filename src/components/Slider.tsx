'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
type Slide = { desktop: string; mobile: string; href: string };
export default function Slider({ slides }: { slides: Slide[] }) {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % slides.length), 5500); return () => clearInterval(t); }, [slides.length]);
  return (
    <section className="relative overflow-hidden">
      <div className="flex transition-transform duration-700" style={{ transform: `translateX(-${i * 100}%)` }}>
        {slides.map((s, k) => (
          <Link key={k} href={s.href} className="w-full shrink-0">
            <picture>
              <source media="(min-width: 768px)" srcSet={s.desktop} />
              <img src={s.mobile} alt="" className="block h-auto w-full" fetchPriority={k === 0 ? 'high' : 'auto'} />
            </picture>
          </Link>
        ))}
      </div>
      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
        {slides.map((_, k) => <button key={k} onClick={() => setI(k)} className={`h-1.5 rounded-full transition-all ${k === i ? 'w-8 bg-gold' : 'w-3 bg-cream/40'}`} aria-label={`Banner ${k + 1}`} />)}
      </div>
    </section>
  );
}
