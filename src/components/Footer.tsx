import Link from 'next/link';
import { SITE } from '@/lib/config';
import { Insta } from './icons';

type L = { label: string; href: string };
const fmtPhone = (p: string) => p.replace(/^55/, '').replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');

// Bandeiras desenhadas de forma simples (cartões brancos com o nome/cor de cada bandeira)
function Card({ children, bg = '#fff' }: { children: React.ReactNode; bg?: string }) {
  return <span className="grid h-[28px] w-[46px] place-items-center overflow-hidden rounded-[3px] border border-white/20" style={{ background: bg }}>{children}</span>;
}
const Brands = ({ nupay }: { nupay?: boolean }) => (
  <div className="grid w-fit grid-cols-4 gap-[6px] sm:grid-cols-5">
    <Card><span className="text-[13px] font-black italic tracking-tight text-[#1a1f71]">VISA</span></Card>
    <Card><svg width="30" height="18" viewBox="0 0 30 18"><circle cx="11" cy="9" r="8" fill="#eb001b" /><circle cx="19" cy="9" r="8" fill="#f79e1b" fillOpacity=".9" /></svg></Card>
    <Card bg="#2e77bc"><span className="text-[7px] font-bold leading-[1.05] text-white text-center">AMERICAN<br />EXPRESS</span></Card>
    <Card bg="#000"><span className="text-[13px] font-bold text-white">elo</span></Card>
    <Card bg="#b3131b"><span className="text-[8.5px] font-bold italic text-white">Hipercard</span></Card>
    <Card><span className="flex items-center gap-[2px] text-[11px] font-semibold text-[#32bcad]"><svg width="10" height="10" viewBox="0 0 24 24"><path fill="#32bcad" d="M12 1.8 22.2 12 12 22.2 1.8 12z" /></svg>pix</span></Card>
    {nupay && <Card bg="#820ad1"><span className="text-[9px] font-bold text-white">NuPay</span></Card>}
  </div>
);
const Ico = ({ d }: { d: string }) => <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d={d} /></svg>;
const I = {
  wa: 'M3.5 20.5l1.3-4A8.5 8.5 0 1 1 8 19.6zM9 8.5c0 3.5 3 6.5 6.5 6.5l1.5-1.5-2-1.2-1 .9a4.6 4.6 0 0 1-2.7-2.7l.9-1-1.2-2z',
  sup: 'M4 13v-1a8 8 0 0 1 16 0v1M4 13h3v5H5a1 1 0 0 1-1-1zM20 13h-3v5h2a1 1 0 0 0 1-1zM17 18c0 2-2 2.5-5 2.5',
  mail: 'M3 6h18v12H3zM3 7l9 6 9-6',
  store: 'M3 9l1.5-5h15L21 9M3 9v11h18V9M3 9h18M9 20v-6h6v6',
};

export default function Footer({ links, welcome, nupay }: { links: L[]; welcome?: string | null; nupay?: boolean }) {
  const wa = SITE.whatsapp;
  const legal = links.filter((l) => /trocas|privacidade|quem somos|como comprar|perguntas|guia|contato/i.test(l.label));
  return (
    <footer className="bg-black text-white">
      {welcome && (
        <div className="border-b border-white/10">
          <div className="container-rs py-10 text-center">
            <p className="mx-auto max-w-[560px] font-exa text-[17px] font-semibold uppercase leading-snug tracking-[.06em] md:text-[20px]">{welcome}</p>
          </div>
        </div>
      )}
      <div className="container-rs grid gap-10 py-12 md:grid-cols-[1fr_1.3fr_1fr] md:gap-8">
        <div>
          <Link href="/"><img src="/logo.png" alt="Reis Store" className="h-[78px] w-auto" /></Link>
          <a href={SITE.instagram} target="_blank" rel="noopener" aria-label="Instagram da Reis Store" className="mt-6 inline-block hover:opacity-70"><Insta size={26} /></a>
        </div>
        <div>
          <h4 className="mb-4 font-sans text-[17px] font-normal">Entre em contato</h4>
          <ul className="space-y-3 text-[14px]">
            <li><a href={`https://wa.me/${wa}`} target="_blank" rel="noopener" className="flex items-center gap-2.5 hover:opacity-70"><Ico d={I.wa} />{fmtPhone(wa)}</a></li>
            <li><a href={`tel:+${wa}`} className="flex items-center gap-2.5 hover:opacity-70"><Ico d={I.sup} />{wa.replace(/^55/, '')}</a></li>
            <li><a href={`mailto:${SITE.email}`} className="flex items-center gap-2.5 hover:opacity-70"><Ico d={I.mail} />{SITE.email}</a></li>
            <li className="flex items-center gap-2.5"><Ico d={I.store} />Congonhal - MG</li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 font-sans text-[17px] font-normal">Formas de pagamento</h4>
          <Brands nupay={nupay} />
          <h4 className="mb-3 mt-6 font-sans text-[17px] font-normal">Segurança</h4>
          <span className="inline-flex items-center gap-2 rounded-[4px] border border-white/40 bg-[#3a3a3a] px-2.5 py-1.5">
            <svg width="20" height="22" viewBox="0 0 24 26" fill="#fff"><path d="M6 11V8a6 6 0 0 1 12 0v3h1.5A1.5 1.5 0 0 1 21 12.5v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 23.5v-11A1.5 1.5 0 0 1 4.5 11zm3 0h6V8a3 3 0 0 0-6 0z" /></svg>
            <span className="leading-none"><span className="block text-[8px] font-semibold tracking-wider text-neutral-300">SITE SEGURO</span><span className="block text-[17px] font-black">SSL</span><span className="block text-[7px] text-neutral-300">CONEXÃO CRIPTOGRAFADA</span></span>
          </span>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-rs flex flex-col gap-3 py-5 text-[11px] text-neutral-400 md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} Reis Store · CNPJ {SITE.cnpj}. Todos os direitos reservados.</span>
          {legal.length > 0 && <nav className="flex flex-wrap gap-x-4 gap-y-1">{legal.map((l) => <Link key={l.href} href={l.href} className="hover:text-white">{l.label === l.label.toUpperCase() ? l.label.charAt(0) + l.label.slice(1).toLowerCase() : l.label}</Link>)}</nav>}
        </div>
      </div>
    </footer>
  );
}
