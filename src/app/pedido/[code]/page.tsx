import { notFound } from 'next/navigation';
import { db } from '@/lib/db';
import { brl } from '@/lib/money';
import { SITE } from '@/lib/config';
import ClearCart from '@/components/ClearCart';
import PixBox from '@/components/PixBox';
import NupayRetry from '@/components/NupayRetry';
import { refreshPix, refreshInfinitePay, refreshNupay } from '@/lib/pay';
import { getSettings } from '@/lib/settings';
export const dynamic = 'force-dynamic';
export const metadata = { title: 'Seu pedido', robots: { index: false } };

const STATUS: Record<string, [string, string]> = {
  pendente: ['Aguardando pagamento', 'Assim que o pagamento for confirmado, seu pedido entra em separação.'],
  pago: ['Pagamento aprovado ✓', 'Seu pedido entrou em separação. Você recebe o código de rastreio pelo WhatsApp assim que for postado.'],
  enviado: ['Pedido enviado 🚚', 'Acompanhe pelo código de rastreio abaixo.'],
  entregue: ['Pedido entregue', 'Obrigado por comprar na Reis Store!'],
  cancelado: ['Pagamento não concluído', 'Se quiser, fale com a gente no WhatsApp para finalizar.'],
};

export default async function Pedido({ params, searchParams }: { params: { code: string }; searchParams: { transaction_nsu?: string; slug?: string; nupay?: string } }) {
  let o = await db.order.findUnique({ where: { code: params.code }, include: { items: true } });
  if (!o) notFound();
  if (o.status === 'pendente' && o.gateway === 'infinitepay') {
    // retorno do checkout da InfinitePay traz transaction_nsu e slug na URL
    await refreshInfinitePay(o.id, { transaction_nsu: searchParams.transaction_nsu ?? null, slug: searchParams.slug ?? null }).catch(() => null);
    o = (await db.order.findUnique({ where: { id: o.id }, include: { items: true } }))!;
  } else if (o.status === 'pendente' && o.gateway === 'nupay') {
    await refreshNupay(o.id).catch(() => null);
    o = (await db.order.findUnique({ where: { id: o.id }, include: { items: true } }))!;
  } else if (o.status === 'pendente' && o.pixTxid) {
    await refreshPix(o.id).catch(() => null);
    o = (await db.order.findUnique({ where: { id: o.id }, include: { items: true } }))!;
  }
  const pixExpired = o.pixExpiresAt && o.pixExpiresAt < new Date();
  const st = await getSettings();
  const doc = st.nubank_tipo === 'cnpj' && st.nubank_chave ? st.nubank_chave.replace(/\D/g, '').replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5') : SITE.cnpj;
  const [t, s] = STATUS[o.status] ?? STATUS.pendente;
  const wa = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`Olá! Meu pedido é o ${o.code}.`)}`;
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      {o.status !== 'cancelado' && <ClearCart />}
      <p className="text-xs uppercase tracking-widest text-mute">Pedido {o.code}</p>
      <h1 className="mt-1 text-[26px] font-semibold tracking-[.04em] md:text-[32px]">{t}</h1>
      <p className="mt-2 text-mute">{s}</p>
      {o.status === 'pendente' && o.pixCode && !pixExpired && <PixBox code={o.pixCode} qr={o.pixQr} orderCode={o.code} expiresAt={o.gateway === 'nubank' ? null : o.pixExpiresAt?.toISOString() ?? null} manual={o.gateway === 'nubank'} whatsapp={SITE.whatsapp} total={brl(o.total)} receiver={o.gateway === 'nubank' ? (st.pix_razao_social || st.nubank_nome) : undefined} legalName={o.gateway === 'nubank' && !!st.pix_razao_social} doc={o.gateway === 'nubank' ? doc : undefined} />}
      {o.status === 'pendente' && o.gateway === 'nupay' && <NupayRetry orderCode={o.code} total={brl(o.total)} cancelled={searchParams.nupay === 'cancelado'} />}
      {o.status === 'pendente' && o.pixCode && pixExpired && <p className="mt-6 rounded-lg bg-panel p-4 text-sm">O Pix deste pedido expirou. Refaça a compra ou chame a gente no WhatsApp.</p>}
      {o.tracking && <p className="mt-4 rounded-lg bg-panel p-4">Rastreio: <b className="text-gold">{o.tracking}</b></p>}
      <div className="mt-8 rounded-xl border border-line p-5">
        {o.items.map((i) => (
          <div key={i.id} className="flex gap-3 border-b border-line py-3 text-sm">
            {i.image && <img src={i.image} alt="" className="h-14 w-14 rounded-lg object-cover" />}
            <div className="flex-1"><p>{i.name}</p><p className="text-xs text-mute">Tam. {i.size} · {i.qty}x</p></div>
            <b>{brl(Number(i.unitPrice) * i.qty)}</b>
          </div>
        ))}
        <div className="mt-3 space-y-1 text-sm">
          {Number(o.couponDiscount) > 0 && <div className="flex justify-between text-gold"><span>Cupom {o.couponCode}</span><span>-{brl(o.couponDiscount)}</span></div>}
          {Number(o.discount) > 0 && <div className="flex justify-between text-gold"><span>Desconto {o.payMethod === 'nupay' ? 'NuPay' : 'Pix'}</span><span>-{brl(o.discount)}</span></div>}
          <div className="flex justify-between"><span>Frete {o.shippingService && <span className="text-xs text-mute">({o.shippingService})</span>}</span><span>{Number(o.shipping) ? brl(o.shipping) : 'Grátis'}</span></div>
          <div className="flex justify-between text-lg font-semibold"><span>Total</span><span>{brl(o.total)}</span></div>
        </div>
      </div>
      <a href={wa} className="btn-ghost mt-6 w-full">Falar com a loja no WhatsApp</a>
    </div>
  );
}
