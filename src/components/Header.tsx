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
          {firstName ? (
            <Link href="/conta/" className="flex items-center gap-2 p-1.5 text-[13px] hover:opacity-80" aria-label={`Minha conta (${firstName})`}>
              <UserIcon size={26} /><span className="hidden lg:inline">Olá, {firstName}</span>
            </Link>
          ) : (
            <div className="flex items-center gap-2 text-[13px]">
              <Link href="/conta/?aba=entrar" className="p-1.5 hover:opacity-80" aria-label="Entrar ou criar conta"><UserIcon size={26} /></Link>
              <span className="hidden items-center gap-2 lg:flex">
                <Link href="/conta/?aba=criar" className="hover:underline">Cadastre-se</Link><span className="text-neutral-500">|</span><Link href="/conta/?aba=entrar" className="hover:underline">Fazer login</Link>
              </span>
            </div>
          )}
          <CartButton />
        </div>
      </div>
      <div className="container-rs pb-3 md:hidden"><Search /></div>
      <NavBar items={nav} />
      <AdBar messages={adbar} />
    </header>
  );
}
