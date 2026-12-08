import Link from 'next/link';
import { db } from '@/lib/db';
import { brl } from '@/lib/money';
import { hasPassword } from '@/lib/auth';
import { getSettings } from '@/lib/settings';
import { sfToken } from '@/lib/shipping';
import { pixGateway, cardGateway } from '@/lib/pay';
import { PageHead, StatusTag, Kpi, fmtDate } from '@/components/admin/ui';

const PAID = ['pago', 'enviado', 'entregue'];
const startOf = (days: number) => { const d = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Sao_Paulo' })); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - days); return new Date(d.getTime() + 3 * 3600e3); };

async function sum(from: Date) {
  const r = await db.order.aggregate({ where: { status: { in: PAID }, createdAt: { gte: from } }, _sum: { total: true }, _count: true });
  return { total: Number(r._sum.total ?? 0), count: r._count };
}

export default async function Inicio() {
  const [hoje, semana, mes, pend, aEnviar, semEstoque, ultimas, s, pix, card, pw] = await Promise.all([
    sum(startOf(0)), sum(startOf(6)), sum(startOf(29)),
    db.order.count({ where: { status: 'pendente' } }),
    db.order.count({ where: { status: 'pago' } }),
    db.product.count({ where: { published: true, variants: { every: { stock: 0 } } } }),
    db.order.findMany({ orderBy: { createdAt: 'desc' }, take: 6 }),
    getSettings(), pixGateway(), cardGateway(), hasPassword(),
  ]);
  const checklist = [
    { ok: pw, t: 'Senha do painel criada', href: '/admin/configuracoes/' },
    { ok: !!pix, t: 'Pix configurado (Nubank: chave, nome e cidade)', href: '/admin/configuracoes/' },
    { ok: !!card, t: 'Cartão configurado (InfiniteTag da InfinitePay)', href: '/admin/configuracoes/' },
    { ok: !!sfToken(s), t: 'Frete em tempo real (token do SuperFrete)', href: '/admin/configuracoes/' },
    { ok: !!s.origem_cep, t: 'CEP de onde você posta os pedidos', href: '/admin/configuracoes/' },
  ];
  const faltam = checklist.filter((c) => !c.ok).length;
  return (
    <div>
      <PageHead title="Início" sub="Resumo da sua loja" />
      {faltam > 0 && (
        <div className="card mb-5">
          <p className="text-[15px] font-semibold">Deixe sua loja pronta para vender</p>
          <p className="mb-3 text-[13px] text-[#6d7175]">Falta{faltam > 1 ? 'm' : ''} {faltam} passo{faltam > 1 ? 's' : ''}</p>
          <ul className="space-y-2">
            {checklist.map((c) => (
              <li key={c.t} className="flex items-center gap-3 text-[14px]">
                <span className={`grid h-5 w-5 place-items-center rounded-full text-[11px] text-white ${c.ok ? 'bg-[#1e7d3a]' : 'border-2 border-[#c9ced4] bg-white'}`}>{c.ok ? '✓' : ''}</span>
                {c.ok ? <span className="text-[#6d7175] line-through">{c.t}</span> : <Link href={c.href} className="text-[#0059d5] hover:underline">{c.t}</Link>}
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <Kpi label="Vendas hoje" value={brl(hoje.total)} sub={`${hoje.count} venda(s) paga(s)`} />
        <Kpi label="Últimos 7 dias" value={brl(semana.total)} sub={`${semana.count} venda(s)`} />
        <Kpi label="Últimos 30 dias" value={brl(mes.total)} sub={`ticket médio ${brl(mes.count ? mes.total / mes.count : 0)}`} href="/admin/estatisticas/" />
        <Kpi label="Produtos esgotados" value={semEstoque} sub="publicados sem estoque" href="/admin/produtos/?status=esgotados" />
      </div>
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        <Link href="/admin/vendas/?status=pendente" className="card flex items-center justify-between hover:border-[#0059d5]"><div><p className="text-[14px] font-medium">Pagamentos pendentes</p><p className="text-[12px] text-[#6d7175]">Pix no Nubank: confira no app e marque como pago</p></div><span className="text-[22px] font-semibold">{pend}</span></Link>
        <Link href="/admin/vendas/?status=pago" className="card flex items-center justify-between hover:border-[#0059d5]"><div><p className="text-[14px] font-medium">Vendas para enviar</p><p className="text-[12px] text-[#6d7175]">Pagas e aguardando postagem</p></div><span className="text-[22px] font-semibold">{aEnviar}</span></Link>
      </div>
      <div className="card mt-5 p-0 md:p-0">
        <div className="flex items-center justify-between border-b border-[#e3e5e8] px-4 py-3"><p className="text-[15px] font-semibold">Últimas vendas</p><Link href="/admin/vendas/" className="text-[13px] text-[#0059d5] hover:underline">Ver todas</Link></div>
        {ultimas.length ? (
          <table className="w-full text-[13px]"><tbody>
            {ultimas.map((o) => (
              <tr key={o.id} className="border-b border-[#f1f2f3]">
                <td><Link href={`/admin/pedidos/${o.id}/`} className="font-medium text-[#0059d5]">#{o.code}</Link></td>
                <td>{o.name}</td><td className="hidden text-[#6d7175] md:table-cell">{fmtDate(o.createdAt)}</td><td className="font-medium">{brl(o.total)}</td><td><StatusTag s={o.status} /></td>
              </tr>
            ))}
          </tbody></table>
        ) : <p className="py-10 text-center text-[14px] text-[#6d7175]">Nenhuma venda ainda.</p>}
      </div>
    </div>
  );
}
