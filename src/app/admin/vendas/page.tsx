import Link from 'next/link';
import type { Prisma } from '@prisma/client';
import { db } from '@/lib/db';
import { brl } from '@/lib/money';
import { PageHead, StatusTag, fmtDate } from '@/components/admin/ui';

const TABS = [['', 'Todas'], ['pendente', 'Pagamento pendente'], ['pago', 'A enviar'], ['enviado', 'Enviadas'], ['entregue', 'Entregues'], ['cancelado', 'Canceladas']];

export default async function Vendas({ searchParams }: { searchParams: { status?: string; q?: string } }) {
  const q = searchParams.q?.trim();
  const where: Prisma.OrderWhereInput = {
    ...(searchParams.status ? { status: searchParams.status } : {}),
    ...(q ? { OR: [{ code: { contains: q, mode: 'insensitive' } }, { name: { contains: q, mode: 'insensitive' } }, { email: { contains: q, mode: 'insensitive' } }, { phone: { contains: q } }] } : {}),
  };
  const [orders, counts] = await Promise.all([
    db.order.findMany({ where, orderBy: { createdAt: 'desc' }, take: 300, include: { items: true } }),
    db.order.groupBy({ by: ['status'], _count: true }),
  ]);
  const cnt = (s: string) => (s ? counts.find((c) => c.status === s)?._count ?? 0 : counts.reduce((a, c) => a + c._count, 0));
  return (
    <div>
      <PageHead title="Vendas" sub={`${cnt('')} vendas no total`} />
      <div className="scrollbar-none mb-4 flex gap-1 overflow-x-auto border-b border-[#e3e5e8]">
        {TABS.map(([s, l]) => (
          <Link key={s} href={`/admin/vendas/${s ? `?status=${s}` : ''}`} className={`shrink-0 border-b-2 px-3 pb-2.5 text-[14px] ${(searchParams.status ?? '') === s ? 'border-[#0059d5] font-medium text-[#0059d5]' : 'border-transparent text-[#6d7175] hover:text-black'}`}>
            {l} <span className="ml-1 rounded-full bg-[#f1f2f3] px-1.5 text-[11px] text-[#6d7175]">{cnt(s)}</span>
          </Link>
        ))}
      </div>
      <div className="card p-0 md:p-0">
        <form className="border-b border-[#e3e5e8] p-3">
          {searchParams.status && <input type="hidden" name="status" value={searchParams.status} />}
          <input name="q" defaultValue={q} placeholder="Buscar por nº da venda, nome, e-mail ou telefone" className="input" />
        </form>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-[13px]">
            <thead className="border-b border-[#e3e5e8] bg-[#fafbfb]"><tr><th>Venda</th><th>Data</th><th>Cliente</th><th>Total</th><th>Pagamento</th><th>Status</th></tr></thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-b border-[#f1f2f3] hover:bg-[#fafbfb]">
                  <td><Link href={`/admin/pedidos/${o.id}/`} className="font-medium text-[#0059d5] hover:underline">#{o.code}</Link><p className="text-[11px] text-[#6d7175]">{o.items.reduce((a, i) => a + i.qty, 0)} item(s)</p></td>
                  <td className="text-[#6d7175]">{fmtDate(o.createdAt)}</td>
                  <td>{o.name}<p className="text-[11px] text-[#6d7175]">{o.city}/{o.state}</p></td>
                  <td className="font-medium">{brl(o.total)}</td>
                  <td className="capitalize">{o.payMethod === 'cartao' ? 'Cartão' : o.payMethod === 'nupay' ? 'NuPay' : 'Pix'}<p className="text-[11px] text-[#6d7175]">{o.gateway}</p>{o.status === 'pendente' && o.gateway === 'nubank' && <p className="text-[11px] font-medium text-[#8a5a00]">conferir Pix no app</p>}</td>
                  <td><StatusTag s={o.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!orders.length && <p className="py-14 text-center text-[14px] text-[#6d7175]">{q || searchParams.status ? 'Nenhuma venda encontrada.' : 'Você ainda não tem vendas. Elas vão aparecer aqui assim que o primeiro cliente comprar.'}</p>}
      </div>
    </div>
  );
}
