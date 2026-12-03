import Link from 'next/link';
import { notFound } from 'next/navigation';
import { db } from '@/lib/db';
import { updateProduct } from '../../actions';
const fmt = (v: any) => (v == null ? '' : Number(v).toFixed(2).replace('.', ','));
export default async function EditProduct({ params, searchParams }: { params: { id: string }; searchParams: { ok?: string } }) {
  const p = await db.product.findUnique({ where: { id: Number(params.id) }, include: { variants: { orderBy: { position: 'asc' } } } });
  if (!p) notFound();
  return (
    <form key={p.updatedAt.getTime()} action={updateProduct} className="max-w-2xl space-y-4">
      <input type="hidden" name="id" value={p.id} />
      {searchParams.ok && <p className="rounded-lg bg-green-950 p-3 text-sm text-green-300">Salvo ✓</p>}
      <div className="flex gap-4">{p.images[0] && <img src={p.images[0]} alt="" className="h-24 w-24 rounded-lg object-cover" />}
        <div className="flex-1"><label className="label">Nome</label><input name="name" defaultValue={p.name} className="input" /><p className="mt-1 text-xs text-mute">{p.sku} · <Link href={`/produtos/${p.handle}/`} className="text-gold underline" target="_blank">ver na loja</Link></p></div></div>
      <div className="grid grid-cols-3 gap-3">
        <div><label className="label">Preço (R$)</label><input name="price" defaultValue={fmt(p.price)} className="input" required /></div>
        <div><label className="label">Promo (R$)</label><input name="promoPrice" defaultValue={fmt(p.promoPrice)} className="input" placeholder="vazio = sem promo" /></div>
        <div><label className="label">Custo (R$)</label><input name="cost" defaultValue={fmt(p.cost)} className="input" /></div>
      </div>
      <div className="grid grid-cols-3 gap-3">
        <div><label className="label">Envio</label><select name="fulfillment" defaultValue={p.fulfillment} className="input"><option value="proprio">Estoque próprio</option><option value="drop">Drop (fornecedor envia)</option></select></div>
        <div><label className="label">Fornecedor</label><input name="supplier" defaultValue={p.supplier ?? ''} className="input" placeholder="ex: DOMM" /></div>
        <div><label className="label">Peso (kg)</label><input name="weightKg" defaultValue={p.weightKg?.toString().replace('.', ',') ?? ''} className="input" placeholder="padrão" /></div>
      </div>
      <div className="flex gap-6 text-sm">
        <label className="flex items-center gap-2"><input type="checkbox" name="published" defaultChecked={p.published} /> Publicado</label>
        <label className="flex items-center gap-2"><input type="checkbox" name="featured" defaultChecked={p.featured} /> Destaque</label>
      </div>
      <div>
        <p className="label">Estoque por tamanho (vazio = ilimitado, 0 = esgotado)</p>
        <div className="grid grid-cols-4 gap-2 md:grid-cols-6">
          {p.variants.map((v) => <div key={v.id}><span className="text-xs text-mute">{v.size}</span><input name={`stock_${v.id}`} defaultValue={v.stock ?? ''} className="input py-2" inputMode="numeric" /></div>)}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div><label className="label">Novo tamanho</label><input name="newSize" className="input" placeholder="ex: 42 ou GG" /></div>
        <div><label className="label">Estoque do novo tamanho</label><input name="newStock" className="input" inputMode="numeric" /></div>
      </div>
      <button className="btn-gold w-full">Salvar produto</button>
    </form>
  );
}
