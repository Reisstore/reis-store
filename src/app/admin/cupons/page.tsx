import { db } from '@/lib/db';
import { brl } from '@/lib/money';
import { saveCoupon } from '../actions';
export default async function Cupons() {
  const list = await db.coupon.findMany({ orderBy: { createdAt: 'desc' } });
  return (
    <div className="grid gap-8 md:grid-cols-[1fr_340px]">
      <table className="w-full text-sm">
        <thead className="text-left text-xs uppercase text-mute"><tr><th className="py-2">Cupom</th><th>Desconto</th><th>Mínimo</th><th>Usos</th><th>Validade</th><th>Status</th></tr></thead>
        <tbody>{list.map((c) => (
          <tr key={c.id} className="border-t border-line">
            <td className="py-2 font-bold text-gold">{c.code}</td>
            <td>{c.type === 'percent' ? `${Number(c.value)}%` : brl(c.value)}</td>
            <td>{Number(c.minSubtotal) ? brl(c.minSubtotal) : '—'}</td>
            <td>{c.uses}{c.maxUses != null && ` / ${c.maxUses}`}</td>
            <td className="text-xs">{c.expiresAt ? c.expiresAt.toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' }) : '—'}</td>
            <td>{c.active ? 'ativo' : <span className="text-mute">pausado</span>}</td>
          </tr>))}
        </tbody>
      </table>
      <form action={saveCoupon} className="h-fit space-y-3 rounded-xl border border-line p-4">
        <h2 className="font-extrabold">Criar / editar cupom</h2>
        <p className="text-xs text-mute">Use o mesmo código para editar um cupom existente.</p>
        <input name="code" placeholder="CÓDIGO" className="input uppercase" required />
        <div className="grid grid-cols-2 gap-2">
          <select name="type" className="input"><option value="percent">% off</option><option value="fixed">R$ off</option></select>
          <input name="value" placeholder="Valor" className="input" required />
        </div>
        <input name="minSubtotal" placeholder="Compra mínima (R$)" className="input" />
        <input name="maxUses" placeholder="Limite de usos (vazio = ilimitado)" className="input" inputMode="numeric" />
        <div><label className="label">Validade</label><input name="expiresAt" type="date" className="input" /></div>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="active" defaultChecked /> Ativo</label>
        <button className="btn-gold w-full">Salvar cupom</button>
      </form>
    </div>
  );
}
