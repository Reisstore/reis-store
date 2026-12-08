import Link from 'next/link';
import { db } from '@/lib/db';
import { updateProduct } from '@/app/admin/actions';
import ImagePicker from './ImagePicker';
import RichText from './RichText';
import { PageHead } from './ui';

const fmt = (v: any) => (v == null ? '' : Number(v).toFixed(2).replace('.', ','));
type Full = NonNullable<Awaited<ReturnType<typeof load>>>;
export const load = (id: number) => db.product.findUnique({ where: { id }, include: { variants: { orderBy: { position: 'asc' } }, categories: true } });

export default async function ProductForm({ p, ok, erro }: { p: Full | null; ok?: string; erro?: string }) {
  const cats = await db.category.findMany({ orderBy: [{ path: 'asc' }] });
  const mine = new Set(p?.categories.map((c) => c.categoryId) ?? []);
  return (
    <form key={p?.updatedAt.getTime() ?? 'novo'} action={updateProduct}>
      <input type="hidden" name="id" value={p?.id ?? ''} />
      <input type="hidden" name="catsSent" value="1" />
      <PageHead title={p ? p.name : 'Novo produto'} back="/admin/produtos/" sub={p ? <Link href={`/produtos/${p.handle}/`} target="_blank" className="text-[#0059d5] hover:underline">Ver na loja ↗</Link> : undefined}>
        <button className="btn-pri">Salvar</button>
      </PageHead>
      {ok && <p className="ok-box mb-4">Produto salvo ✓</p>}
      {erro && <p className="err-box mb-4">{erro}</p>}
      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          <section className="card space-y-4">
            <div><label className="label">Nome</label><input name="name" defaultValue={p?.name} required className="input" /></div>
            <div><label className="label">Descrição</label><RichText name="descriptionHtml" initial={p?.descriptionHtml ?? ''} /></div>
          </section>
          <section className="card">
            <p className="mb-3 text-[15px] font-semibold">Fotos</p>
            <ImagePicker images={p?.images ?? []} />
          </section>
          <section className="card">
            <p className="mb-3 text-[15px] font-semibold">Preços</p>
            <div className="grid gap-3 sm:grid-cols-3">
              <div><label className="label">Preço (R$)</label><input name="price" defaultValue={fmt(p?.price)} required className="input" inputMode="decimal" /></div>
              <div><label className="label">Preço promocional (R$)</label><input name="promoPrice" defaultValue={fmt(p?.promoPrice)} className="input" inputMode="decimal" placeholder="Opcional" /></div>
              <div><label className="label">Custo (R$)</label><input name="cost" defaultValue={fmt(p?.cost)} className="input" inputMode="decimal" placeholder="Só você vê" /></div>
            </div>
            <p className="mt-2 text-[12px] text-[#6d7175]">Com preço promocional, a loja mostra o preço normal riscado e o % OFF. No Pix o cliente ainda ganha o desconto do Pix.</p>
          </section>
          <section className="card">
            <p className="mb-3 text-[15px] font-semibold">Tamanhos e estoque</p>
            {p && p.variants.length > 0 && (
              <table className="mb-4 w-full text-[13px]">
                <thead className="border-b border-[#e3e5e8]"><tr><th className="!px-0">Tamanho</th><th>Estoque</th><th>SKU</th></tr></thead>
                <tbody>{p.variants.map((v) => (
                  <tr key={v.id} className="border-b border-[#f1f2f3]">
                    <td className="!px-0 font-medium">{v.size}</td>
                    <td><input name={`stock_${v.id}`} defaultValue={v.stock ?? ''} placeholder="Ilimitado" className="input w-28 py-1.5" inputMode="numeric" /></td>
                    <td><input name={`vsku_${v.id}`} defaultValue={v.sku ?? ''} className="input py-1.5" /></td>
                  </tr>
                ))}</tbody>
              </table>
            )}
            <div className="grid gap-3 sm:grid-cols-[1fr_160px]">
              <div><label className="label">Adicionar tamanhos</label><input name="newSizes" className="input" placeholder="Ex: 38, 39, 40, 41  ou  P, M, G, GG" /></div>
              <div><label className="label">Estoque de cada</label><input name="newStock" className="input" inputMode="numeric" placeholder="Vazio = ilimitado" /></div>
            </div>
            <p className="mt-2 text-[12px] text-[#6d7175]">Estoque vazio = ilimitado · 0 = esgotado (o tamanho aparece riscado na loja).</p>
          </section>
          <section className="card space-y-3">
            <p className="text-[15px] font-semibold">Google (SEO)</p>
            <div><label className="label">Título para o Google</label><input name="seoTitle" defaultValue={p?.seoTitle ?? ''} maxLength={70} className="input" placeholder={p?.name} /></div>
            <div><label className="label">Descrição para o Google</label><textarea name="seoDescription" defaultValue={p?.seoDescription ?? ''} maxLength={160} rows={2} className="input" /></div>
            {p ? <p className="text-[12px] text-[#6d7175]">Endereço: reisstoremg.com/produtos/{p.handle}/</p> : <div><label className="label">Endereço (URL)</label><input name="handle" className="input" placeholder="gerado a partir do nome" /></div>}
          </section>
        </div>
        <div className="space-y-4">
          <section className="card space-y-3">
            <label className="flex items-center justify-between text-[14px]">Mostrar na loja <input type="checkbox" name="published" defaultChecked={p?.published ?? true} className="h-4 w-4 accent-[#0059d5]" /></label>
            <label className="flex items-center justify-between text-[14px]">Produto em destaque <input type="checkbox" name="featured" defaultChecked={p?.featured ?? false} className="h-4 w-4 accent-[#0059d5]" /></label>
          </section>
          <section className="card">
            <p className="mb-2 text-[15px] font-semibold">Categorias</p>
            <div className="max-h-[360px] space-y-1 overflow-y-auto">
              {cats.map((c) => {
                const depth = c.path.split('/').length - 1;
                return <label key={c.id} className="flex items-center gap-2 text-[13px]" style={{ paddingLeft: depth * 16 }}><input type="checkbox" name="cat" value={c.id} defaultChecked={mine.has(c.id)} className="accent-[#0059d5]" />{c.name}</label>;
              })}
            </div>
          </section>
          <section className="card space-y-3">
            <p className="text-[15px] font-semibold">Envio</p>
            <div><label className="label">Quem envia</label><select name="fulfillment" defaultValue={p?.fulfillment ?? 'proprio'} className="input"><option value="proprio">Estoque próprio</option><option value="drop">Drop (fornecedor envia)</option></select></div>
            <div><label className="label">Fornecedor</label><input name="supplier" defaultValue={p?.supplier ?? ''} className="input" placeholder="Ex: DOMM" /></div>
            <div><label className="label">Peso (kg)</label><input name="weightKg" defaultValue={p?.weightKg?.toString().replace('.', ',') ?? ''} className="input" placeholder="Padrão da categoria" /></div>
            <div><label className="label">Ref / SKU</label><input name="sku" defaultValue={p?.sku ?? ''} className="input" placeholder="Ex: DM-4550" /></div>
          </section>
          <button className="btn-pri w-full">Salvar produto</button>
        </div>
      </div>
    </form>
  );
}
