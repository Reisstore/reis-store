import Link from 'next/link';
import { db } from '@/lib/db';
import { brl } from '@/lib/money';
import { PageHead, fmtDate } from '@/components/admin/ui';

// Clientes = quem já fez pedido na loja (agrupado por e-mail).
export default async function Clientes({ searchParams }: { searchParams: { q?: string } }) {
  const q = searchParams.q?.trim().toLowerCase();
  const orders = await db.order.findMany({ orderBy: { createdAt: 'desc' }, select: { id: true, code: true, name: true, email: true, phone: true, city: true, state: true, total: true, status: true, createdAt: true } });
  const map = new Map<string, { name: string; email: string; phone: string; city: string; state: string; orders: number; paid: number; spent: number; last: Date; lastId: number }>();
  for (const o of orders) {
    const k = o.email.toLowerCase();
    const c = map.get(k) ?? { name: o.name, email: o.email, phone: o.phone, city: o.city, state: o.state, orders: 0, paid: 0, spent: 0, last: o.createdAt, lastId: o.id };
    c.orders++;
    if (['pago', 'enviado', 'entregue'].includes(o.status)) { c.paid++; c.spent += Number(o.total); }
    map.set(k, c);
  }
  let list = Array.from(map.values());
  if (q) list = list.filter((c) => `${c.name} ${c.email} ${c.phone}`.toLowerCase().includes(q));
  return (
    <div>
      <PageHead title="Clientes" sub={`${map.size} clientes`} />
      <div className="card p-0 md:p-0">
        <form className="border-b border-[#e3e5e8] p-3"><input name="q" defaultValue={searchParams.q} placeholder="Buscar por nome, e-mail ou telefone" className="input" /></form>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-[13px]">
            <thead className="border-b border-[#e3e5e8] bg-[#fafbfb]"><tr><th>Cliente</th><th>Contato</th><th>Cidade</th><th>Pedidos</th><th>Total gasto</th><th>Última compra</th></tr></thead>
            <tbody>
              {list.map((c) => (
                <tr key={c.email} className="border-b border-[#f1f2f3]">
                  <td className="font-medium">{c.name}{c.paid > 1 && <span className="tag ml-2 bg-[#ebf8ef] text-[#1e7d3a]">Recorrente</span>}</td>
                  <td><a href={`https://wa.me/55${c.phone.replace(/\D/g, '')}`} target="_blank" rel="noopener" className="text-[#0059d5]">{c.phone}</a><p className="text-[11px] text-[#6d7175]">{c.email}</p></td>
                  <td>{c.city}/{c.state}</td>
                  <td>{c.paid} pago(s){c.orders > c.paid && <span className="text-[11px] text-[#6d7175]"> · {c.orders - c.paid} outro(s)</span>}</td>
                  <td className="font-medium">{brl(c.spent)}</td>
                  <td><Link href={`/admin/pedidos/${c.lastId}/`} className="text-[#0059d5]">{fmtDate(c.last)}</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!list.length && <p className="py-12 text-center text-[14px] text-[#6d7175]">{q ? 'Nenhum cliente encontrado.' : 'Os clientes aparecem aqui depois do primeiro pedido.'}</p>}
      </div>
    </div>
  );
}
