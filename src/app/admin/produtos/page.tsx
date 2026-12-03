import Link from 'next/link';
import { db } from '@/lib/db';
import { brl } from '@/lib/money';
export default async function Products({ searchParams }: { searchParams: { q?: string } }) {
  const q = searchParams.q?.trim();
  const rows = await db.product.findMany({
    where: q ? { OR: [{ name: { contains: q, mode: 'insensitive' } }, { sku: { contains: q, mode: 'insensitive' } }] } : {},
    include: { variants: { orderBy: { position: 'asc' } } }, orderBy: { id: 'desc' }, take: 500,
  });
  return (
    <div>
      <form className="mb-4 flex gap-2"><input name="q" defaultValue={q} placeholder="Buscar por nome ou Ref (DM-4550)" className="input" /><button className="btn-gold">Buscar</button></form>
      <p className="mb-2 text-xs text-mute">{rows.length} produtos</p>
      <div className="divide-y divide-line">
        {rows.map((p) => (
          <Link key={p.id} href={`/admin/produtos/${p.id}/`} className="flex items-center gap-3 py-2 text-sm hover:bg-panel">
            {p.images[0] && <img src={p.images[0]} alt="" className="h-12 w-12 rounded object-cover" />}
            <div className="flex-1"><p className={p.published ? '' : 'text-mute line-through'}>{p.fulfillment === 'drop' && <span className="mr-2 rounded bg-gold px-1.5 text-[10px] font-extrabold text-ink">DROP</span>}{p.name}</p>
              <p className="text-xs text-mute">{p.sku} · {p.variants.map((v) => `${v.size}${v.stock === 0 ? '✕' : ''}`).join(' ')}</p></div>
            <b>{brl(Number(p.promoPrice ?? p.price))}</b>
          </Link>
        ))}
      </div>
    </div>
  );
}
