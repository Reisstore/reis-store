import Link from 'next/link';
import { db } from '@/lib/db';
import { brl } from '@/lib/money';
import { PageHead, Kpi } from '@/components/admin/ui';

const PAID = ['pago', 'enviado', 'entregue'];
const day = (d: Date) => d.toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo', day: '2-digit', month: '2-digit' });

export default async function Estatisticas({ searchParams }: { searchParams: { dias?: string } }) {
  const dias = [7, 30, 90].includes(Number(searchParams.dias)) ? Number(searchParams.dias) : 30;
  const from = new Date(Date.now() - dias * 864e5);
  const [orders, all] = await Promise.all([
    db.order.findMany({ where: { status: { in: PAID }, createdAt: { gte: from } }, include: { items: true } }),
    db.order.count({ where: { createdAt: { gte: from } } }),
  ]);
  const total = orders.reduce((a, o) => a + Number(o.total), 0);
  const itens = orders.reduce((a, o) => a + o.items.reduce((b, i) => b + i.qty, 0), 0);
  const custo = await (async () => {
    const ids = Array.from(new Set(orders.flatMap((o) => o.items.map((i) => i.productId).filter(Boolean)))) as number[];
    const costs = new Map((await db.product.findMany({ where: { id: { in: ids } }, select: { id: true, cost: true } })).map((p) => [p.id, p.cost ? Number(p.cost) : null]));
    let c = 0, known = true;
    for (const o of orders) for (const i of o.items) { const k = i.productId ? costs.get(i.productId) : null; if (k == null) known = false; else c += k * i.qty; }
    return { c, known };
  })();
  const byDay = new Map<string, number>();
  for (let k = dias - 1; k >= 0; k--) byDay.set(day(new Date(Date.now() - k * 864e5)), 0);
  for (const o of orders) { const d = day(o.createdAt); byDay.set(d, (byDay.get(d) ?? 0) + Number(o.total)); }
  const series = Array.from(byDay.entries()); const max = Math.max(1, ...series.map(([, v]) => v));
  const prod = new Map<string, { qty: number; total: number }>();
  for (const o of orders) for (const i of o.items) { const p = prod.get(i.name) ?? { qty: 0, total: 0 }; p.qty += i.qty; p.total += Number(i.unitPrice) * i.qty; prod.set(i.name, p); }
  const top = Array.from(prod.entries()).sort((a, b) => b[1].qty - a[1].qty).slice(0, 10);
  const group = (f: (o: (typeof orders)[number]) => string) => { const m = new Map<string, { n: number; v: number }>(); for (const o of orders) { const k = f(o); const x = m.get(k) ?? { n: 0, v: 0 }; x.n++; x.v += Number(o.total); m.set(k, x); } return Array.from(m.entries()).sort((a, b) => b[1].v - a[1].v); };
  const pay = group((o) => `${o.payMethod === 'cartao' ? 'Cartão' : o.payMethod === 'nupay' ? 'NuPay' : 'Pix'}${o.gateway ? ` · ${o.gateway}` : ''}`);
  const uf = group((o) => o.state);
  return (
    <div>
      <PageHead title="Estatísticas" sub={`Vendas pagas nos últimos ${dias} dias`}>
        <div className="flex rounded-md border border-[#c9ced4] bg-white text-[13px]">
          {[7, 30, 90].map((d) => <Link key={d} href={`/admin/estatisticas/?dias=${d}`} className={`px-3 py-1.5 ${d === dias ? 'bg-[#e8f0fd] font-medium text-[#0059d5]' : ''}`}>{d} dias</Link>)}
        </div>
      </PageHead>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <Kpi label="Faturamento" value={brl(total)} />
        <Kpi label="Vendas pagas" value={orders.length} sub={`${all} pedidos criados`} />
        <Kpi label="Ticket médio" value={brl(orders.length ? total / orders.length : 0)} sub={`${itens} itens vendidos`} />
        <Kpi label="Lucro bruto estimado" value={custo.known ? brl(total - custo.c) : '—'} sub={custo.known ? 'faturamento − custo dos produtos' : 'preencha o custo nos produtos'} />
      </div>
      <div className="card mt-4">
        <p className="mb-4 text-[15px] font-semibold">Faturamento por dia</p>
        <div className="flex h-48 items-end gap-[2px]">
          {series.map(([d, v]) => (
            <div key={d} className="group relative flex h-full flex-1 flex-col justify-end">
              <div className="min-h-[2px] rounded-t-sm bg-[#0059d5]/85 group-hover:bg-[#0047ab]" style={{ height: `${(v / max) * 100}%` }} />
              <span className="pointer-events-none absolute -top-7 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded bg-black px-1.5 py-0.5 text-[11px] text-white group-hover:block">{d}: {brl(v)}</span>
            </div>
          ))}
        </div>
        <div className="mt-1 flex justify-between text-[11px] text-[#6d7175]"><span>{series[0]?.[0]}</span><span>{series[series.length - 1]?.[0]}</span></div>
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <div className="card">
          <p className="mb-3 text-[15px] font-semibold">Produtos mais vendidos</p>
          {top.length ? <table className="w-full text-[13px]"><tbody>{top.map(([n, x], k) => (
            <tr key={n} className="border-b border-[#f1f2f3]"><td className="!pl-0 w-6 text-[#6d7175]">{k + 1}</td><td>{n}</td><td className="text-right">{x.qty} un.</td><td className="!pr-0 text-right font-medium">{brl(x.total)}</td></tr>
          ))}</tbody></table> : <p className="py-6 text-center text-[13px] text-[#6d7175]">Sem vendas no período.</p>}
        </div>
        <div className="space-y-4">
          {[['Meios de pagamento', pay], ['Vendas por estado', uf]].map(([t, rows]) => (
            <div key={t as string} className="card">
              <p className="mb-3 text-[15px] font-semibold">{t as string}</p>
              {(rows as typeof pay).length ? (rows as typeof pay).map(([k, x]) => (
                <div key={k} className="mb-2 text-[13px]">
                  <div className="flex justify-between"><span>{k}</span><span>{x.n} · {brl(x.v)}</span></div>
                  <div className="mt-1 h-1.5 rounded bg-[#f1f2f3]"><div className="h-1.5 rounded bg-[#0059d5]" style={{ width: `${(x.v / total) * 100}%` }} /></div>
                </div>
              )) : <p className="py-4 text-center text-[13px] text-[#6d7175]">Sem vendas no período.</p>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
