'use client';
import Link from 'next/link';
import { useState } from 'react';
type Cat = { id: number; name: string; path: string; children: { id: number; name: string; path: string }[] };
export default function MobileMenu({ menu }: { menu: Cat[] }) {
  const [open, setOpen] = useState(false);
  const [exp, setExp] = useState<number | null>(null);
  return (
    <>
      <button className="p-2 lg:hidden" onClick={() => setOpen(true)} aria-label="Menu">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
      </button>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} />
          <nav className="absolute left-0 top-0 h-full w-80 max-w-[85%] overflow-y-auto bg-ink p-5">
            <div className="mb-4 flex items-center justify-between">
              <img src="/logo.png" alt="Reis Store" className="h-9" />
              <button onClick={() => setOpen(false)} className="text-2xl text-mute">×</button>
            </div>
            {menu.map((c) => (
              <div key={c.id} className="border-b border-line">
                <div className="flex items-center justify-between">
                  <Link href={`/${c.path}/`} onClick={() => setOpen(false)} className="flex-1 py-3 text-sm font-bold uppercase tracking-wider">{c.name}</Link>
                  {c.children.length > 0 && <button className="px-3 py-3 text-gold" onClick={() => setExp(exp === c.id ? null : c.id)}>{exp === c.id ? '−' : '+'}</button>}
                </div>
                {exp === c.id && c.children.map((s) => (
                  <Link key={s.id} href={`/${s.path}/`} onClick={() => setOpen(false)} className="block py-2 pl-4 text-sm text-mute">{s.name}</Link>
                ))}
              </div>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
