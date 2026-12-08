import Link from 'next/link';
import { db } from '@/lib/db';
import { brl } from '@/lib/money';
const COR: Record<string, string> = { pendente: 'text-mute', pago: 'text-green-400', enviado: 'text-gold', entregue: 'text-cream', cancelado: 'text-red-400' };
export default async function Orders({ searchParams }: { searchParams: { status?: string } }) {
  const where = searchParams.status ? { status: searchParams.status } : {};
  const [orders, stats] = await Promise.all([
    db.order.findMany({ where, orderBy: { createdAt: 'desc' }, take: 200, include: { items: true } }),
    db.order.groupBy({ by: ['status'], _count: true, _sum: { total: true } }),
  ]);
  return (
    <div>
      <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-5">
        {['pendente', 'pago', 'enviado', 'entregue', 'cancelado'].map((s) => {
          const st = stats.find((x) => x.status === s);
          return (
            <Link key={s} href={`/admin/?status=${s}`} className={`rounded-xl border p-3 ${searchParams.status === s ? 'border-gold' : 'border-line'}`}>
              <p className="text-xs uppercase text-mute">{s}</p><b className="text-lg">{st?._count ?? 0}</b>
              <p className="text-xs text-mute">{brl(Number(st?._sum.total ?? 0))}</p>
            </Link>
          );
        })}
      </div>
      <table className="w-full text-sm">
        <thead className="text-left text-xs uppercase text-mute"><tr><th className="py-2">Pedido</th><th>Cliente</th><th>Itens</th><th>Total</th><th>Status</th><th>Data</th></tr></thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id} className="border-t border-line">
              <td className="py-3"><Link href={`/admin/pedidos/${o.id}/`} className="font-bold text-gold">{o.code}</Link></td>
              <td>{o.name}<br /><span className="text-xs text-mute">{o.city}/{o.state}</span></td>
              <td className="text-xs">{o.items.map((i) => `${i.qty}x ${i.name.slice(0, 30)} (${i.size})`).join(', ')}</td>
              <td>{brl(o.total)}<br /><span className="text-xs text-mute">{o.payMethod}{o.gateway ? ` · ${o.gateway}` : ''}</span>{o.status === 'pendente' && o.gateway === 'nubank' && <span className="block text-[10px] font-bold text-gold">conferir Pix no app</span>}</td>
              <td className={COR[o.status]}>{o.status}</td>
              <td className="text-xs text-mute">{o.createdAt.toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' })}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {!orders.length && <p className="py-10 text-center text-mute">Nenhum pedido ainda.</p>}
    </div>
  );
}
