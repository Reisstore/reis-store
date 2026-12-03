import Link from 'next/link';
import CartButton from './CartButton';
import MobileMenu from './MobileMenu';
import { SITE } from '@/lib/config';

type Cat = { id: number; name: string; path: string; children: { id: number; name: string; path: string }[] };

export default function Header({ menu, freeMin }: { menu: Cat[]; freeMin: number }) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/95 backdrop-blur">
      <div className="overflow-hidden bg-gold py-2 text-[11px] font-bold uppercase tracking-wider text-ink">
        <div className="mx-auto flex max-w-7xl justify-center gap-10 px-4">
          {SITE.adbar(freeMin).map((t, i) => <span key={i} className={i > 0 ? 'hidden md:inline' : ''}>{t}</span>)}
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
        <MobileMenu menu={menu} />
        <Link href="/" className="shrink-0"><img src="/logo.png" alt="Reis Store" className="h-10 w-auto md:h-12" /></Link>
        <nav className="hidden flex-1 justify-center lg:flex">
          {menu.map((c) => (
            <div key={c.id} className="group relative">
              <Link href={`/${c.path}/`} className="block px-3 py-4 text-xs font-bold uppercase tracking-wider hover:text-gold">{c.name}</Link>
              {c.children.length > 0 && (
                <div className="invisible absolute left-0 top-full z-50 min-w-56 rounded-b-xl border border-line bg-panel p-3 opacity-0 shadow-xl transition group-hover:visible group-hover:opacity-100">
                  {c.children.map((s) => (
                    <Link key={s.id} href={`/${s.path}/`} className="block rounded px-3 py-2 text-sm text-mute hover:bg-ink hover:text-gold">{s.name}</Link>
                  ))}
                  <Link href={`/${c.path}/`} className="mt-1 block border-t border-line px-3 pt-2 text-xs font-bold uppercase text-gold">Ver tudo</Link>
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1">
          <form action="/busca/" className="hidden md:block">
            <input name="q" placeholder="Buscar..." className="w-44 rounded-full border border-line bg-panel px-4 py-2 text-sm focus:border-gold focus:outline-none" />
          </form>
          <Link href="/busca/" className="p-2 md:hidden" aria-label="Buscar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
          </Link>
          <CartButton />
        </div>
      </div>
    </header>
  );
}
