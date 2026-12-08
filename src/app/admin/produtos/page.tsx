import Link from 'next/link';
import type { Prisma } from '@prisma/client';
import { db } from '@/lib/db';
import { brl } from '@/lib/money';
import { toggleProduct } from '../actions';
import { PageHead } from '@/components/admin/ui';

const FILTERS = [['', 'Todos'], ['publicados', 'Publicados'], ['ocultos', 'Ocultos'], ['esgotados', 'Sem estoque'], ['drop', 'Drop'], ['promo', 'Em promoção']];

export default async function Products({ searchParams }: { searchParams: { q?: string; status?: string; cat?: string } }) {
  const q = searchParams.q?.trim();
  const f = searchParams.status ?? '';
  const where: Prisma.ProductWhereInput = {
    ...(q ? { OR: [{ name: { contains: q, mode: 'insensitive' } }, { sku: { contains: q, mode: 'insensitive' } }, { handle: { contains: q, mode: 'insensitive' } }] } : {}),
    ...(f === 'publicados' ? { published: true } : f === 'ocultos' ? { published: false } : f === 'esgotados' ? { variants: { every: { stock: 0 } } } : f === 'drop' ? { fulfillment: 'drop' } : f === 'promo' ? { promoPrice: { not: null } } : {}),
    ...(searchParams.cat ? { categories: { some: { category: { OR: [{ path: searchParams.cat }, { path: { startsWith: searchParams.cat + '/' } }] } } } } : {}),
  };
  const [rows, total, cats] = await Promise.all([
    db.product.findMany({ where, include: { variants: { orderBy: { position: 'asc' } } }, orderBy: { id: 'desc' }, take: 600 }),
    db.product.count(),
    db.category.findMany({ where: { parentId: null }, orderBy: { position: 'asc' } }),
  ]);
  const qs = (k: string, v: string) => { const p = new URLSearchParams(Object.entries(searchParams).filter(([, x]) => x) as [string, string][]); v ? p.set(k, v) : p.delete(k); const s = p.toString(); return `/admin/produtos/${s ? `?${s}` : ''}`; };
  return (
    <div>
      <PageHead title="Produtos" sub={`${total} produtos cadastrados`}><Link href="/admin/produtos/novo/" className="btn-pri">+ Adicionar produto</Link></PageHead>
      <div className="card p-0 md:p-0">
        <div className="flex flex-wrap gap-2 border-b border-[#e3e5e8] p-3">
          <form className="min-w-[220px] flex-1">
            {f && <input type="hidden" name="status" value={f} />}{searchParams.cat && <input type="hidden" name="cat" value={searchParams.cat} />}
            <input name="q" defaultValue={q} placeholder="Buscar por nome, SKU ou Ref" className="input" />
          </form>
          <div className="flex flex-wrap gap-1.5">
            {FILTERS.map(([v, l]) => <Link key={v} href={qs('status', v)} className={`rounded-full border px-3 py-1.5 text-[13px] ${f === v ? 'border-[#0059d5] bg-[#e8f0fd] text-[#0059d5]' : 'border-[#c9ced4] bg-white'}`}>{l}</Link>)}
          </div>
          <div className="flex w-full flex-wrap gap-1.5">
            <Link href={qs('cat', '')} className={`text-[12px] ${!searchParams.cat ? 'font-semibold text-[#0059d5]' : 'text-[#6d7175]'}`}>Todas as categorias</Link>
            {cats.map((c) => <Link key={c.id} href={qs('cat', c.path)} className={`text-[12px] ${searchParams.cat === c.path ? 'font-semibold text-[#0059d5]' : 'text-[#6d7175]'}`}>· {c.name}</Link>)}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-[13px]">
            <thead className="border-b border-[#e3e5e8] bg-[#fafbfb]"><tr><th>Produto</th><th>Estoque</th><th>Preço</th><th>Promocional</th><th className="text-right">Visível</th></tr></thead>
            <tbody>
              {rows.map((p) => {
                const unl = p.variants.some((v) => v.stock === null);
                const stock = p.variants.reduce((a, v) => a + (v.stock ?? 0), 0);
                return (
                  <tr key={p.id} className="border-b border-[#f1f2f3] hover:bg-[#fafbfb]">
                    <td>
                      <Link href={`/admin/produtos/${p.id}/`} className="flex items-center gap-3">
                        {p.images[0] ? <img src={p.images[0]} alt="" className="h-11 w-11 shrink-0 rounded-md object-cover" /> : <span className="h-11 w-11 shrink-0 rounded-md bg-[#f1f2f3]" />}
                        <span><span className="font-medium text-[#1f1f1f] hover:text-[#0059d5]">{p.name}</span>
                          <span className="block text-[11px] text-[#6d7175]">{p.fulfillment === 'drop' && <span className="tag mr-1 bg-[#fff4d6] text-[#8a5a00]">Drop</span>}{p.sku ?? ''} {p.variants.length} tamanho(s)</span></span>
                      </Link>
                    </td>
                    <td>{unl ? <span className="text-[#6d7175]">Ilimitado</span> : stock === 0 ? <span className="tag bg-[#fdeeee] text-[#b42318]">Sem estoque</span> : `${stock} un.`}</td>
                    <td>{brl(p.price)}</td>
                    <td>{p.promoPrice ? brl(p.promoPrice) : <span className="text-[#c9ced4]">—</span>}</td>
                    <td className="text-right">
                      <form action={toggleProduct}><input type="hidden" name="id" value={p.id} />
                        <button className={`relative inline-block h-5 w-9 rounded-full transition ${p.published ? 'bg-[#0059d5]' : 'bg-[#c9ced4]'}`} aria-label={p.published ? 'Ocultar da loja' : 'Mostrar na loja'} title={p.published ? 'Visível na loja' : 'Oculto'}>
                          <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all ${p.published ? 'left-[18px]' : 'left-0.5'}`} />
                        </button>
                      </form>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {!rows.length && <p className="py-12 text-center text-[14px] text-[#6d7175]">Nenhum produto encontrado.</p>}
      </div>
    </div>
  );
}
