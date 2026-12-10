'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const I = {
  home: 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  sales: 'M4 4h2l2.4 10.4a1 1 0 0 0 1 .8h8.4a1 1 0 0 0 1-.8L20 8H7M9 20h.01M18 20h.01',
  products: 'M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8',
  cats: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  clients: 'M16 19c0-2.8-1.8-4.5-4-4.5S8 16.2 8 19M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM20 19c0-2-1-3.4-2.6-4M17 6.3a3 3 0 0 1 0 5.4M4 19c0-2 1-3.4 2.6-4M7 6.3a3 3 0 0 0 0 5.4',
  disc: 'M20 12l-8 8-9-9V4h7zM7.5 7.5h.01',
  stats: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  cfg: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z',
  store: 'M3 9l1.5-5h15L21 9M3 9v11h18V9M3 9h18M9 20v-6h6v6',
  out: 'M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 17l-5-5 5-5M5 12h11',
};
const Ico = ({ d }: { d: string }) => <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>;

const MENU = [
  { href: '/admin/', label: 'Início', icon: I.home, exact: true },
  { href: '/admin/vendas/', label: 'Vendas', icon: I.sales, match: ['/admin/vendas', '/admin/pedidos'] },
  { href: '/admin/produtos/', label: 'Produtos', icon: I.products },
  { href: '/admin/categorias/', label: 'Categorias', icon: I.cats },
  { href: '/admin/domm/', label: 'Sincronizar DOMM', icon: 'M4 4v6h6M20 20v-6h-6M5.6 15a7 7 0 0 0 12.3 2.4L20 14M4 10l2.1-3.4A7 7 0 0 1 18.4 9' },
  { href: '/admin/clientes/', label: 'Clientes', icon: I.clients },
  { href: '/admin/descontos/', label: 'Descontos', icon: I.disc },
  { href: '/admin/estatisticas/', label: 'Estatísticas', icon: I.stats },
];

export default function Sidebar({ pending, logout }: { pending: number; logout: () => Promise<void> }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const active = (m: { href: string; exact?: boolean; match?: string[] }) => (m.exact ? path === m.href || path === m.href.slice(0, -1) : (m.match ?? [m.href.slice(0, -1)]).some((x) => path.startsWith(x)));
  const Item = ({ m }: { m: (typeof MENU)[number] | { href: string; label: string; icon: string } }) => (
    <Link href={m.href} onClick={() => setOpen(false)} className={`flex items-center gap-3 rounded-md px-3 py-2 text-[14px] transition ${active(m as any) ? 'bg-[#e8f0fd] font-medium text-[#0059d5]' : 'text-[#303030] hover:bg-[#f2f4f6]'}`}>
      <Ico d={m.icon} /> <span className="flex-1">{m.label}</span>
      {m.href === '/admin/vendas/' && pending > 0 && <span className="rounded-full bg-[#0059d5] px-1.5 text-[11px] font-semibold text-white">{pending}</span>}
    </Link>
  );
  const nav = (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 border-b border-[#e3e5e8] px-4 py-4">
        <span className="grid h-9 w-9 place-items-center rounded-md bg-black"><img src="/logo.png" alt="" className="h-7 w-auto" /></span>
        <div className="leading-tight"><p className="text-[14px] font-semibold">Reis Store</p><a href="/" target="_blank" className="text-[12px] text-[#0059d5] hover:underline">reisstoremg.com</a></div>
      </div>
      <nav className="flex-1 space-y-0.5 overflow-y-auto p-3">{MENU.map((m) => <Item key={m.href} m={m} />)}</nav>
      <div className="space-y-0.5 border-t border-[#e3e5e8] p-3">
        <Item m={{ href: '/admin/configuracoes/', label: 'Configurações', icon: I.cfg }} />
        <a href="/" target="_blank" className="flex items-center gap-3 rounded-md px-3 py-2 text-[14px] text-[#303030] hover:bg-[#f2f4f6]"><Ico d={I.store} /> Ver minha loja</a>
        <form action={logout}><button className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-[14px] text-[#303030] hover:bg-[#f2f4f6]"><Ico d={I.out} /> Sair</button></form>
      </div>
    </div>
  );
  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[240px] border-r border-[#e3e5e8] bg-white lg:block">{nav}</aside>
      <div className="sticky top-0 z-30 flex items-center gap-3 border-b border-[#e3e5e8] bg-white px-4 py-3 lg:hidden">
        <button onClick={() => setOpen(true)} aria-label="Menu"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 7h16M4 12h16M4 17h16" /></svg></button>
        <span className="text-[15px] font-semibold">Reis Store</span>
      </div>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-[260px] bg-white">{nav}</aside>
        </div>
      )}
    </>
  );
}
