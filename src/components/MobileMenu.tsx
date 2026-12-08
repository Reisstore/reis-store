'use client';
import Link from 'next/link';
import { useState } from 'react';
import type { NavEntry } from './NavBar';
import { Close, MenuIcon, Plus, Minus } from './icons';
export default function MobileMenu({ items }: { items: NavEntry[] }) {
  const [open, setOpen] = useState(false);
  const [exp, setExp] = useState<string | null>(null);
  return (
    <>
      <button className="-ml-1 p-1.5 md:hidden" onClick={() => setOpen(true)} aria-label="Menu"><MenuIcon size={26} /></button>
      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} />
          <nav className="absolute left-0 top-0 h-full w-[85%] max-w-sm overflow-y-auto bg-white text-black">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <span className="font-exa text-sm font-semibold">Menu</span>
              <button onClick={() => setOpen(false)} aria-label="Fechar"><Close /></button>
            </div>
            {items.map((c) => (
              <div key={c.href + c.label} className="border-b border-line px-5">
                <div className="flex items-center justify-between">
                  <Link href={c.href} onClick={() => setOpen(false)} className="flex-1 py-3.5 text-sm">{c.label}</Link>
                  {c.children.length > 0 && <button className="p-2" onClick={() => setExp(exp === c.href ? null : c.href)} aria-label="Abrir submenu">{exp === c.href ? <Minus /> : <Plus />}</button>}
                </div>
                {exp === c.href && (
                  <div className="pb-3">
                    {c.children.map((s) => (
                      <div key={s.href}>
                        <Link href={s.href} onClick={() => setOpen(false)} className="block py-2 pl-3 text-sm text-neutral-700">{s.label}</Link>
                        {s.children.map((g) => <Link key={g.href} href={g.href} onClick={() => setOpen(false)} className="block py-1.5 pl-6 text-[13px] text-neutral-500">{g.label}</Link>)}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
