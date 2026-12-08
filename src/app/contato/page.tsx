import Crumbs from '@/components/Crumbs';
import { SITE } from '@/lib/config';
export const metadata = { title: 'Contato', alternates: { canonical: '/contato/' } };
export default function Contato() {
  const wa = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent('Olá! Vim pelo site da Reis Store.')}`;
  return (
    <div className="container-rs py-8">
      <Crumbs items={[{ name: 'Início', href: '/' }, { name: 'Contato' }]} />
      <h1 className="mt-3 text-[26px] font-semibold tracking-[.04em] md:text-[34px]">Contato</h1>
      <div className="mt-6 grid max-w-[900px] gap-4 md:grid-cols-3">
        <a href={wa} target="_blank" rel="noopener" className="border border-line p-5 hover:border-black"><p className="text-[13px] text-neutral-500">WhatsApp</p><p className="mt-1 text-[15px]">{SITE.phone}</p></a>
        <a href={`mailto:${SITE.email}`} className="border border-line p-5 hover:border-black"><p className="text-[13px] text-neutral-500">E-mail</p><p className="mt-1 text-[15px]">{SITE.email}</p></a>
        <a href={SITE.instagram} target="_blank" rel="noopener" className="border border-line p-5 hover:border-black"><p className="text-[13px] text-neutral-500">Instagram</p><p className="mt-1 text-[15px]">@reisstore.oficial_</p></a>
      </div>
      <a href={wa} target="_blank" rel="noopener" className="mt-8 inline-block bg-black px-6 py-3 text-[14px] text-white">Falar no WhatsApp</a>
    </div>
  );
}
