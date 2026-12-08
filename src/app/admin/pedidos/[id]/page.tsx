import Link from 'next/link';
import { notFound } from 'next/navigation';
import { db } from '@/lib/db';
import { brl } from '@/lib/money';
import { updateOrder } from '../../actions';
import { PageHead, StatusTag, STATUS_LABEL, fmtDate } from '@/components/admin/ui';

export default async function OrderDetail({ params }: { params: { id: string } }) {
  const o = await db.order.findUnique({ where: { id: Number(params.id) }, include: { items: true } });
  if (!o) notFound();
  const wa = `https://wa.me/55${o.phone.replace(/\D/g, '')}`;
  const Row = ({ l, v, b }: { l: string; v: string; b?: boolean }) => <div className={`flex justify-between py-1 ${b ? 'text-[15px] font-semibold' : ''}`}><span>{l}</span><span>{v}</span></div>;
  return (
    <div>
      <PageHead title={`Venda #${o.code}`} sub={fmtDate(o.createdAt)} back="/admin/vendas/"><StatusTag s={o.status} /></PageHead>
      <div className="grid gap-4 lg:grid-cols-[1fr_340px]">
        <div className="space-y-4">
          <div className="card">
            <p className="mb-3 text-[15px] font-semibold">Produtos</p>
            {o.items.map((i) => (
              <div key={i.id} className="flex items-center gap-3 border-b border-[#f1f2f3] py-3 last:border-0">
                {i.image ? <img src={i.image} alt="" className="h-14 w-14 rounded-md object-cover" /> : <span className="h-14 w-14 rounded-md bg-[#f1f2f3]" />}
                <div className="flex-1 text-[13px]">
                  <p className="font-medium">{i.name}</p>
                  <p className="text-[#6d7175]">Tamanho {i.size} · {i.qty} x {brl(i.unitPrice)}</p>
                  {i.fulfillment === 'drop' && <span className="tag mt-1 bg-[#fff4d6] text-[#8a5a00]">Drop · {i.supplier ?? 'fornecedor'} envia</span>}
                </div>
                <span className="text-[13px] font-medium">{brl(Number(i.unitPrice) * i.qty)}</span>
              </div>
            ))}
            <div className="mt-3 border-t border-[#e3e5e8] pt-3 text-[13px]">
              <Row l="Subtotal" v={brl(o.subtotal)} />
              {o.couponCode && <Row l={`Cupom ${o.couponCode}`} v={`-${brl(o.couponDiscount)}`} />}
              {Number(o.discount) > 0 && <Row l={`Desconto ${o.payMethod === 'nupay' ? 'NuPay' : 'Pix'}`} v={`-${brl(o.discount)}`} />}
              <Row l={`Frete${o.shippingService ? ` (${o.shippingService})` : ''}`} v={brl(o.shipping)} />
              <Row l="Total" v={brl(o.total)} b />
              <p className="mt-1 text-[12px] text-[#6d7175]">{o.payMethod === 'cartao' ? 'Cartão' : o.payMethod === 'nupay' ? 'NuPay' : 'Pix'}{o.gateway ? ` via ${o.gateway}` : ''}{o.paidAt ? ` · pago em ${fmtDate(o.paidAt)}` : ''}{o.mpPaymentId ? ` · MP #${o.mpPaymentId}` : ''}</p>
            </div>
          </div>
          <form action={updateOrder} className="card space-y-4">
            <input type="hidden" name="id" value={o.id} />
            <p className="text-[15px] font-semibold">Andamento da venda</p>
            {o.status === 'pendente' && o.gateway === 'nubank' && <p className="rounded-md bg-[#fff4d6] p-3 text-[13px] text-[#8a5a00]">Pix direto no Nubank: confira no app se caiu {brl(o.total)} antes de marcar como pago. Ao marcar como pago, o estoque é baixado.</p>}
            <div className="grid gap-3 md:grid-cols-2">
              <div><label className="label">Status</label><select name="status" defaultValue={o.status} className="input">{Object.entries(STATUS_LABEL).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></div>
              <div><label className="label">Código de rastreio</label><input name="tracking" defaultValue={o.tracking ?? ''} className="input" /></div>
            </div>
            <div><label className="label">Anotações internas</label><textarea name="notes" defaultValue={o.notes ?? ''} rows={3} className="input" /></div>
            <div className="flex flex-wrap gap-2">
              <button className="btn-pri">Salvar</button>
              {o.tracking && <a className="btn-sec" target="_blank" rel="noopener" href={`${wa}?text=${encodeURIComponent(`Olá ${o.name.split(' ')[0]}! Seu pedido ${o.code} da Reis Store foi enviado. Rastreio: ${o.tracking}`)}`}>Enviar rastreio no WhatsApp</a>}
            </div>
          </form>
        </div>
        <div className="space-y-4">
          <div className="card text-[13px]">
            <p className="mb-2 text-[15px] font-semibold">Cliente</p>
            <p className="font-medium">{o.name}</p>
            <p className="text-[#6d7175]">CPF {o.cpf}</p>
            <a href={`mailto:${o.email}`} className="block text-[#0059d5]">{o.email}</a>
            <a href={wa} target="_blank" rel="noopener" className="block text-[#0059d5]">{o.phone} (WhatsApp)</a>
            <Link href={`/admin/clientes/?q=${encodeURIComponent(o.email)}`} className="mt-2 inline-block text-[12px] text-[#0059d5] hover:underline">Ver histórico do cliente</Link>
          </div>
          <div className="card text-[13px]">
            <p className="mb-2 text-[15px] font-semibold">Entrega</p>
            <p>{o.street}, {o.number}{o.complement ? ` – ${o.complement}` : ''}</p>
            <p>{o.district} · {o.city}/{o.state}</p>
            <p>CEP {o.cep}</p>
            {o.tracking && <p className="mt-2">Rastreio: <b className="font-medium">{o.tracking}</b></p>}
          </div>
        </div>
      </div>
    </div>
  );
}
