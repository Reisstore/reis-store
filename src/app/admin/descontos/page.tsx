import { db } from '@/lib/db';
import { brl } from '@/lib/money';
import { saveCoupon } from '../actions';
import { PageHead } from '@/components/admin/ui';

export default async function Descontos({ searchParams }: { searchParams: { ok?: string; edit?: string } }) {
  const list = await db.coupon.findMany({ orderBy: { createdAt: 'desc' } });
  const e = searchParams.edit ? list.find((c) => c.code === searchParams.edit) : null;
  const expired = (d: Date | null) => !!d && d < new Date();
  return (
    <div>
      <PageHead title="Descontos" sub="Cupons de desconto" />
      {searchParams.ok && <p className="ok-box mb-4">Cupom salvo ✓</p>}
      <div className="grid gap-4 lg:grid-cols-[1fr_340px]">
        <div className="card p-0 md:p-0">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-[13px]">
              <thead className="border-b border-[#e3e5e8] bg-[#fafbfb]"><tr><th>Cupom</th><th>Desconto</th><th>Compra mínima</th><th>Usos</th><th>Validade</th><th>Status</th></tr></thead>
              <tbody>{list.map((c) => (
                <tr key={c.id} className="border-b border-[#f1f2f3]">
                  <td><a href={`/admin/descontos/?edit=${c.code}`} className="font-medium text-[#0059d5]">{c.code}</a></td>
                  <td>{c.type === 'percent' ? `${Number(c.value)}%` : brl(c.value)}</td>
                  <td>{Number(c.minSubtotal) ? brl(c.minSubtotal) : '—'}</td>
                  <td>{c.uses}{c.maxUses != null && ` / ${c.maxUses}`}</td>
                  <td>{c.expiresAt ? c.expiresAt.toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' }) : 'Sem validade'}</td>
                  <td>{!c.active ? <span className="tag bg-[#f1f2f3] text-[#6d7175]">Pausado</span> : expired(c.expiresAt) ? <span className="tag bg-[#fdeeee] text-[#b42318]">Vencido</span> : <span className="tag bg-[#ebf8ef] text-[#1e7d3a]">Ativo</span>}</td>
                </tr>))}
              </tbody>
            </table>
          </div>
          {!list.length && <p className="py-12 text-center text-[14px] text-[#6d7175]">Nenhum cupom criado ainda.</p>}
        </div>
        <form action={saveCoupon} key={e?.code ?? 'novo'} className="card h-fit space-y-3">
          <p className="text-[15px] font-semibold">{e ? `Editar ${e.code}` : 'Criar cupom'}</p>
          <div><label className="label">Código</label><input name="code" defaultValue={e?.code} placeholder="EX: BEMVINDO10" className="input uppercase" required readOnly={!!e} /></div>
          <div className="grid grid-cols-2 gap-2">
            <div><label className="label">Tipo</label><select name="type" defaultValue={e?.type ?? 'percent'} className="input"><option value="percent">% de desconto</option><option value="fixed">R$ de desconto</option></select></div>
            <div><label className="label">Valor</label><input name="value" defaultValue={e ? Number(e.value).toString().replace('.', ',') : ''} className="input" required inputMode="decimal" /></div>
          </div>
          <div><label className="label">Compra mínima (R$)</label><input name="minSubtotal" defaultValue={e && Number(e.minSubtotal) ? Number(e.minSubtotal).toString().replace('.', ',') : ''} className="input" placeholder="Opcional" /></div>
          <div><label className="label">Limite de usos</label><input name="maxUses" defaultValue={e?.maxUses ?? ''} className="input" inputMode="numeric" placeholder="Vazio = ilimitado" /></div>
          <div><label className="label">Válido até</label><input name="expiresAt" type="date" defaultValue={e?.expiresAt ? e.expiresAt.toISOString().slice(0, 10) : ''} className="input" /></div>
          <label className="flex items-center gap-2 text-[14px]"><input type="checkbox" name="active" defaultChecked={e?.active ?? true} className="accent-[#0059d5]" /> Ativo</label>
          <p className="text-[12px] text-[#6d7175]">Um cupom ativo chamado BEMVINDO10 aparece automaticamente na faixa do topo e no rodapé da loja.</p>
          <div className="flex gap-2"><button className="btn-pri flex-1">Salvar cupom</button>{e && <a href="/admin/descontos/" className="btn-sec">Novo</a>}</div>
        </form>
      </div>
    </div>
  );
}
