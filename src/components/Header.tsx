import Link from 'next/link';
import CartButton from './CartButton';
import MobileMenu from './MobileMenu';
import NavBar, { type NavEntry } from './NavBar';
import AdBar from './AdBar';
import { SearchIcon, UserIcon } from './icons';

function Search({ className = '' }: { className?: string }) {
  return (
    <form action="/busca/" className={`relative ${className}`} role="search">
      <input name="q" placeholder="Buscar" aria-label="Buscar" className="h-[44px] w-full border border-neutral-500 bg-black pl-3 pr-11 text-sm text-white placeholder:text-neutral-400 focus:border-white focus:outline-none" />
      <button className="absolute right-2.5 top-1/2 -translate-y-1/2 text-white" aria-label="Buscar"><SearchIcon size={22} /></button>
    </form>
  );
}

export default function Header({ nav, adbar, firstName }: { nav: NavEntry[]; adbar: string[]; firstName?: string | null }) {
  return (
    <header className="sticky top-0 z-40 bg-black text-white">
      <div className="container-rs flex items-center gap-4 py-3 md:h-[100px] md:py-0">
        <MobileMenu items={nav} />
        <Link href="/" className="shrink-0"><img src="/logo.png" alt="Reis Store" className="h-[58px] w-auto md:h-[72px]" /></Link>
        <Search className="ml-auto hidden w-[430px] md:block" />
        <div className="ml-auto flex items-center gap-3 md:ml-2">
          <Link href="/conta/" className="flex items-center gap-1.5 p-1.5 hover:opacity-80" aria-label={firstName ? `Minha conta (${firstName})` : 'Entrar ou criar conta'}>
            <UserIcon size={24} />
            <span className="hidden text-[12px] leading-tight lg:block">{firstName ? <>Olá, {firstName}<br /><b className="font-semibold">Minha conta</b></> : <>Entre ou<br /><b className="font-semibold">cadastre-se</b></>}</span>
          </Link>
          <CartButton />
        </div>
      </div>
      <div className="container-rs pb-3 md:hidden"><Search /></div>
      <NavBar items={nav} />
      <AdBar messages={adbar} />
    </header>
  );
}
