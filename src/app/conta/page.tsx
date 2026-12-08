import { redirect } from 'next/navigation';
import Crumbs from '@/components/Crumbs';
import { SITE } from '@/lib/config';
export const metadata = { title: 'Minha conta', robots: { index: false } };
async function find(fd: FormData) {
  'use server';
  const code = String(fd.get('code') ?? '').trim().replace(/^#/, '').toUpperCase();
  if (code) redirect(`/pedido/${encodeURIComponent(code)}/`);
}
export default function Conta() {
  return (
    <div className="container-rs py-8">
      <Crumbs items={[{ name: 'Início', href: '/' }, { name: 'Minha conta' }]} />
      <h1 className="mt-3 text-[26px] font-semibold tracking-[.04em] md:text-[34px]">Acompanhe seu pedido</h1>
      <p className="mt-2 max-w-[560px] text-[14px]">Digite o número do pedido que você recebeu ao finalizar a compra para ver o status do pagamento e da entrega.</p>
      <form action={find} className="mt-6 flex max-w-[460px]">
        <input name="code" required placeholder="Número do pedido" className="input" />
        <button className="shrink-0 bg-black px-6 text-[14px] text-white">Ver pedido</button>
      </form>
      <p className="mt-6 text-[13px]">Não encontrou? <a href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent('Olá! Quero saber do meu pedido.')}`} className="underline" target="_blank" rel="noopener">Fale com a gente no WhatsApp</a>.</p>
    </div>
  );
}
