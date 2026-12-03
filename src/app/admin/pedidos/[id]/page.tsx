import { notFound } from 'next/navigation';
import { db } from '@/lib/db';
import { brl } from '@/lib/money';
import { updateOrder } from '../../actions';
export default async function OrderDetail({ params }: { params: { id: string } }) {
  const o = await db.order.findUnique({ where: { id: Number(params.id) }, include: { items: true } });
  if (!o) notFound();
  const wa = `https://wa.me/55${o.phone.replace(/\D/g, '')}`;
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="rounded-xl border border-line p-5 text-sm">
        <h1 className="text-xl font-extrabold">{o.code}</h1>
        <p className="mt-3"><b>{o.name}</b> · CPF {o.cpf}<br />{o.email} · <a href={wa} className="text-gold underline">{o.phone}</a></p>
        <p className="mt-3 text-mute">{o.street}, {o.number} {o.complement}<br />{o.district} · {o.city}/{o.state} · CEP {o.cep}</p>
        <div className="mt-4">{o.items.map((i) => <p key={i.id}>{i.fulfillment === 'drop' && <span className="mr-1 rounded bg-gold px-1.5 text-[10px] font-extrabold text-ink">DROP {i.supplier}</span>}{i.qty}x {i.name} — Tam. <b>{i.size}</b> — {brl(Number(i.unitPrice) * i.qty)}</p>)}</div>
        <p className="mt-4">Subtotal {brl(o.subtotal)}{o.couponCode && ` · Cupom ${o.couponCode} -${brl(o.couponDiscount)}`} · Pix -{brl(o.discount)} · Frete {brl(o.shipping)} ({o.shippingService})<br /><b className="text-lg">Total {brl(o.total)}</b> ({o.payMethod})</p>
        {o.mpPaymentId && <p className="mt-2 text-xs text-mute">Pagamento MP #{o.mpPaymentId}</p>}
      </div>
      <form action={updateOrder} className="space-y-4 rounded-xl border border-line p-5">
        <input type="hidden" name="id" value={o.id} />
        <div><label className="label">Status</label><select name="status" defaultValue={o.status} className="input">{['pendente', 'pago', 'enviado', 'entregue', 'cancelado'].map((s) => <option key={s}>{s}</option>)}</select></div>
        <div><label className="label">Código de rastreio</label><input name="tracking" defaultValue={o.tracking ?? ''} className="input" /></div>
        <div><label className="label">Observações</label><input name="notes" defaultValue={o.notes ?? ''} className="input" /></div>
        <button className="btn-gold w-full">Salvar</button>
        {o.tracking && <a className="btn-ghost w-full" href={`${wa}?text=${encodeURIComponent(`Olá ${o.name.split(' ')[0]}! Seu pedido ${o.code} da Reis Store foi enviado. Rastreio: ${o.tracking}`)}`}>Enviar rastreio no WhatsApp</a>}
      </form>
    </div>
  );
}
