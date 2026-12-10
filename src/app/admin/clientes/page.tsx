import Link from 'next/link';
import { db } from '@/lib/db';
import { brl } from '@/lib/money';
import { PageHead, Kpi, fmtDate } from '@/components/admin/ui';

// Clientes = contas criadas no site + quem já comprou (agrupado por e-mail).
export default async function Clientes({ searchParams }: { searchParams: { q?: string; f?: string } }) {
  const q = searchParams.q?.trim().toLowerCase();
  const [orders, accounts] = await Promise.all([
    db.order.findMany({ orderBy: { createdAt: 'desc' }, select: { id: true, name: true, email: true, phone: true, city: true, state: true, total: true, status: true, createdAt: true } }),
    db.customer.findMany({ orderBy: { createdAt: 'desc' } }),
  ]);
  type Row = { name: string; email: string; phone: string; city: string; account: boolean; createdAt: Date | null; lastSeen: Date | null; visits: number; marketing: boolean; orders: number; paid: number; spent: number; last: Date | null; lastId: number | null };
  const map = new Map<string, Row>();
  for (const a of accounts) map.set(a.email.toLowerCase(), { name: a.name, email: a.email, phone: a.phone, city: a.city ? `${a.city}/${a.state ?? ''}` : '', account: true, createdAt: a.createdAt, lastSeen: a.lastSeenAt, visits: a.visits, marketing: a.marketing, orders: 0, paid: 0, spent: 0, last: null, lastId: null });
  for (const o of orders) {
    const k = o.email.toLowerCase();
    const c = map.get(k) ?? { name: o.name, email: o.email, phone: o.phone, city: `${o.city}/${o.state}`, account: false, createdAt: null, lastSeen: null, visits: 0, marketing: false, orders: 0, paid: 0, spent: 0, last: null, lastId: null };
    c.orders++;
    if (!c.last) { c.last = o.createdAt; c.lastId = o.id; if (!c.city) c.city = `${o.city}/${o.state}`; }
    if (['pago', 'enviado', 'entregue'].includes(o.status)) { c.paid++; c.spent += Number(o.total); }
    map.set(k, c);
  }
  let list = Array.from(map.values());
  const f = searchParams.f ?? '';
  if (f === 'contas') list = list.filter((c) => c.account);
  if (f === 'sem-compra') list = list.filter((c) => c.account && c.paid === 0);
  if (f === 'compradores') list = list.filter((c) => c.paid > 0);
  if (f === 'ofertas') list = list.filter((c) => c.marketing);
  if (q) list = list.filter((c) => `${c.name} ${c.email} ${c.phone}`.toLowerCase().includes(q));
  list.sort((a, b) => (b.lastSeen ?? b.last ?? b.createdAt ?? new Date(0)).getTime() - (a.lastSeen ?? a.last ?? a.createdAt ?? new Date(0)).getTime());
  const week = Date.now() - 7 * 864e5;
  const FILTERS = [['', 'Todos'], ['contas', 'Com conta'], ['sem-compra', 'Conta sem compra'], ['compradores', 'Já compraram'], ['ofertas', 'Aceitam ofertas']];
  const csv = 'data:text/csv;charset=utf-8,' + encodeURIComponent('﻿Nome;E-mail;WhatsApp;Cidade;Conta;Aceita ofertas;Pedidos pagos;Total gasto\n' + list.map((c) => [c.name, c.email, c.phone, c.city, c.account ? 'sim' : 'não', c.marketing ? 'sim' : 'não', c.paid, c.spent.toFixed(2).replace('.', ',')].join(';')).join('\n'));
  return (
    <div>
      <PageHead title="Clientes" sub={`${map.size} clientes`}><a href={csv} download="clientes-reis-store.csv" className="btn-sec">Exportar lista</a></PageHead>
      <div className="mb-4 grid grid-cols-2 gap-3 md:grid-cols-4">
        <Kpi label="Contas criadas" value={accounts.length} sub={`${accounts.filter((a) => a.createdAt.getTime() > week).length} nos últimos 7 dias`} />
        <Kpi label="Acessaram (7 dias)" value={accounts.filter((a) => (a.lastSeenAt?.getTime() ?? 0) > week).length} sub="clientes logados" />
        <Kpi label="Conta sem compra" value={Array.from(map.values()).filter((c) => c.account && c.paid === 0).length} sub="bons para chamar no WhatsApp" href="/admin/clientes/?f=sem-compra" />
        <Kpi label="Aceitam ofertas" value={accounts.filter((a) => a.marketing).length} href="/admin/clientes/?f=ofertas" />
      </div>
      <div className="card p-0 md:p-0">
        <div className="flex flex-wrap gap-2 border-b border-[#e3e5e8] p-3">
          <form className="min-w-[220px] flex-1">{f && <input type="hidden" name="f" value={f} />}<input name="q" defaultValue={searchParams.q} placeholder="Buscar por nome, e-mail ou telefone" className="input" /></form>
          <div className="flex flex-wrap gap-1.5">{FILTERS.map(([v, l]) => <Link key={v} href={`/admin/clientes/${v ? `?f=${v}` : ''}`} className={`rounded-full border px-3 py-1.5 text-[13px] ${f === v ? 'border-[#0059d5] bg-[#e8f0fd] text-[#0059d5]' : 'border-[#c9ced4] bg-white'}`}>{l}</Link>)}</div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-[13px]">
            <thead className="border-b border-[#e3e5e8] bg-[#fafbfb]"><tr><th>Cliente</th><th>Contato</th><th>Cidade</th><th>Conta</th><th>Último acesso</th><th>Pedidos</th><th>Total gasto</th></tr></thead>
            <tbody>
              {list.map((c) => (
                <tr key={c.email} className="border-b border-[#f1f2f3]">
                  <td className="font-medium">{c.name}{c.paid > 1 && <span className="tag ml-2 bg-[#ebf8ef] text-[#1e7d3a]">Recorrente</span>}</td>
                  <td><a href={`https://wa.me/55${c.phone.replace(/\D/g, '').replace(/^55/, '')}`} target="_blank" rel="noopener" className="text-[#0059d5]">{c.phone}</a><p className="text-[11px] text-[#6d7175]">{c.email}</p></td>
                  <td>{c.city || '—'}</td>
                  <td>{c.account ? <span className="tag bg-[#e8f0fd] text-[#0047ab]">Desde {c.createdAt!.toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' })}</span> : <span className="text-[#6d7175]">Sem conta</span>}{c.marketing && <p className="text-[11px] text-[#1e7d3a]">aceita ofertas</p>}</td>
                  <td>{c.lastSeen ? <>{fmtDate(c.lastSeen)}<p className="text-[11px] text-[#6d7175]">{c.visits} acesso(s)</p></> : '—'}</td>
                  <td>{c.paid} pago(s){c.orders > c.paid && <span className="text-[11px] text-[#6d7175]"> · {c.orders - c.paid} outro(s)</span>}</td>
                  <td>{c.lastId ? <Link href={`/admin/pedidos/${c.lastId}/`} className="font-medium text-[#0059d5]">{brl(c.spent)}</Link> : brl(c.spent)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!list.length && <p className="py-12 text-center text-[14px] text-[#6d7175]">{q || f ? 'Nenhum cliente encontrado.' : 'Os clientes aparecem aqui quando criam conta ou fazem o primeiro pedido.'}</p>}
      </div>
    </div>
  );
}
