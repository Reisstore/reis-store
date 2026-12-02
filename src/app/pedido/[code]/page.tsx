import { notFound } from 'next/navigation';
import { db } from '@/lib/db';
import { brl } from '@/lib/money';
import { SITE } from '@/lib/config';
import ClearCart from '@/components/ClearCart';
export const dynamic = 'force-dynamic';
export const metadata = { title: 'Seu pedido', robots: { index: false } };

const STATUS: Record<string, [string, string]> = {
  pendente: ['Aguardando pagamento', 'Assim que o Mercado Pago confirmar, seu pedido entra em separação.'],
  pago: ['Pagamento aprovado ✓', 'Seu pedido será postado em até 5 dias úteis. Você receberá o rastreio pelo WhatsApp.'],
  enviado: ['Pedido enviado 🚚', 'Acompanhe pelo código de rastreio abaixo.'],
  entregue: ['Pedido entregue', 'Obrigado por comprar na Reis Store!'],
  cancelado: ['Pagamento não concluído', 'Se quiser, fale com a gente no WhatsApp para finalizar.'],
};

export default async function Pedido({ params }: { params: { code: string } }) {
  const o = await db.order.findUnique({ where: { code: params.code }, include: { items: true } });
  if (!o) notFound();
  const [t, s] = STATUS[o.status] ?? STATUS.pendente;
  const wa = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`Olá! Meu pedido é o ${o.code}.`)}`;
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      {o.status !== 'cancelado' && <ClearCart />}
      <p className="text-xs uppercase tracking-widest text-mute">Pedido {o.code}</p>
      <h1 className="mt-1 text-3xl font-extrabold">{t}</h1>
      <p className="mt-2 text-mute">{s}</p>
      {o.tracking && <p className="mt-4 rounded-lg bg-panel p-4">Rastreio: <b className="text-gold">{o.tracking}</b></p>}
      <div className="mt-8 rounded-2xl border border-line p-5">
        {o.items.map((i) => (
          <div key={i.id} className="flex gap-3 border-b border-line py-3 text-sm">
            {i.image && <img src={i.image} alt="" className="h-14 w-14 rounded-lg object-cover" />}
            <div className="flex-1"><p>{i.name}</p><p className="text-xs text-mute">Tam. {i.size} · {i.qty}x</p></div>
            <b>{brl(Number(i.unitPrice) * i.qty)}</b>
          </div>
        ))}
        <div className="mt-3 space-y-1 text-sm">
          {Number(o.discount) > 0 && <div className="flex justify-between text-gold"><span>Desconto Pix</span><span>-{brl(o.discount)}</span></div>}
          <div className="flex justify-between"><span>Frete</span><span>{Number(o.shipping) ? brl(o.shipping) : 'Grátis'}</span></div>
          <div className="flex justify-between text-lg font-extrabold"><span>Total</span><span>{brl(o.total)}</span></div>
        </div>
      </div>
      <a href={wa} className="btn-ghost mt-6 w-full">Falar com a loja no WhatsApp</a>
    </div>
  );
}
