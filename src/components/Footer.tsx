import Link from 'next/link';
import { SITE } from '@/lib/config';
import { Insta, Face } from './icons';

type L = { label: string; href: string };
const Pay = ({ t, c = '#000' }: { t: string; c?: string }) => (
  <span className="inline-grid h-[24px] min-w-[38px] place-items-center rounded-[3px] border border-neutral-300 bg-white px-1.5 text-[9px] font-bold uppercase" style={{ color: c }}>{t}</span>
);

export default function Footer({ links, welcome, nupay }: { links: L[]; welcome?: string | null; nupay?: boolean }) {
  const phone = SITE.whatsapp;
  return (
    <footer className="bg-white text-black">
      {welcome && (
        <div className="container-rs pb-10 pt-12 text-center">
          <p className="mx-auto max-w-[560px] font-exa text-[17px] font-semibold uppercase leading-snug tracking-[.06em] md:text-[20px]">{welcome}</p>
        </div>
      )}
      <div className="container-rs grid grid-cols-1 gap-8 pb-10 pt-6 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <h4 className="mb-4 font-sans text-[16px]">Departamentos</h4>
          {links.map((l) => <Link key={l.href} href={l.href} className="block py-[7px] text-[13px] hover:opacity-60">{l.label}</Link>)}
        </div>
        <div className="hidden sm:block">
          <h4 className="mb-4 font-sans text-[16px]">Navegação</h4>
          {links.map((l) => <Link key={l.href} href={l.href} className="block py-[7px] text-[13px] hover:opacity-60">{l.label}</Link>)}
        </div>
        <div>
          <h4 className="mb-4 font-sans text-[16px]">Entre em contato</h4>
          <a href={`https://wa.me/${phone}`} className="block py-[7px] text-[13px] hover:opacity-60">{phone}</a>
          <a href={`tel:+${phone}`} className="block py-[7px] text-[13px] hover:opacity-60">{SITE.phone}</a>
          <a href={`mailto:${SITE.email}`} className="block py-[7px] text-[13px] hover:opacity-60">{SITE.email}</a>
        </div>
        <div className="flex gap-4">
          <a href={SITE.instagram} target="_blank" rel="noopener" aria-label="Instagram" className="hover:opacity-60"><Insta /></a>
          <a href={SITE.facebook} target="_blank" rel="noopener" aria-label="Facebook" className="hover:opacity-60"><Face /></a>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-rs grid gap-5 py-6 md:grid-cols-2">
          <div className="flex flex-wrap items-center gap-2 text-[14px]">
            <span className="mr-2">Meios de pagamento</span>
            <Pay t="Pix" c="#32bcad" />{nupay && <Pay t="NuPay" c="#820ad1" />}<Pay t="Visa" c="#1a1f71" /><Pay t="Master" c="#eb001b" /><Pay t="Elo" /><Pay t="Amex" c="#2e77bc" /><Pay t="Hiper" c="#b3131b" />
          </div>
          <div className="flex flex-wrap items-center gap-2 text-[14px]">
            <span className="mr-2">Meios de envio</span>
            <Pay t="Correios" c="#00416b" /><Pay t="Jadlog" c="#d71920" />
          </div>
        </div>
      </div>
      <div className="bg-[#e6e6e6]">
        <div className="container-rs flex flex-col gap-2 py-4 text-[11px] md:flex-row md:items-center md:justify-between">
          <span>Copyright Reis Store · CNPJ {SITE.cnpj} - {new Date().getFullYear()}. Todos os direitos reservados.</span>
          <span className="flex items-center gap-1.5"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg> Site seguro · conexão criptografada (HTTPS)</span>
        </div>
      </div>
    </footer>
  );
}
