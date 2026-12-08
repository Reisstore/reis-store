'use client';
import Link from 'next/link';
import { useRef } from 'react';
import { ChevronL, ChevronR } from './icons';
export type NavEntry = { label: string; href: string; children: { label: string; href: string; children: { label: string; href: string }[] }[] };
export default function NavBar({ items }: { items: NavEntry[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const go = (d: number) => ref.current?.scrollBy({ left: d * 300, behavior: 'smooth' });
  return (
    <nav className="relative hidden border-y border-neutral-800 bg-black text-white md:block">
      <div className="container-rs relative flex items-center">
        <button onClick={() => go(-1)} className="absolute -left-1 z-10 bg-black px-1 py-3 text-neutral-400 hover:text-white" aria-label="Anterior"><ChevronL size={16} /></button>
        <div ref={ref} className="scrollbar-none flex flex-1 overflow-x-auto px-4">
          {items.map((it) => (
            <div key={it.href + it.label} className="group static shrink-0">
              <Link href={it.href} className="block whitespace-nowrap px-[17px] py-[13px] text-[15px] tracking-[.02em] hover:opacity-70">{it.label}</Link>
              {it.children.length > 0 && (
                <div className="invisible absolute left-0 right-0 top-full z-50 border-t border-neutral-800 bg-black opacity-0 transition group-hover:visible group-hover:opacity-100">
                  <div className="container-rs grid grid-cols-4 gap-x-8 gap-y-1 py-6">
                    {it.children.map((c) => (
                      <div key={c.href} className="mb-3">
                        <Link href={c.href} className="block py-1 text-sm font-semibold hover:opacity-70">{c.label}</Link>
                        {c.children.map((g) => <Link key={g.href} href={g.href} className="block py-0.5 text-[13px] text-neutral-300 hover:text-white">{g.label}</Link>)}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
        <button onClick={() => go(1)} className="absolute -right-1 z-10 bg-black px-1 py-3 text-neutral-400 hover:text-white" aria-label="Próximo"><ChevronR size={16} /></button>
      </div>
    </nav>
  );
}
