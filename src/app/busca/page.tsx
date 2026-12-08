import { db } from '@/lib/db';
import { toCard } from '@/lib/catalog';
import ProductCard from '@/components/ProductCard';
export const metadata = { title: 'Busca', robots: { index: false } };
export const dynamic = 'force-dynamic';
export default async function Busca({ searchParams }: { searchParams: { q?: string } }) {
  const q = (searchParams.q ?? '').trim();
  const terms = q.split(/\s+/).filter(Boolean).slice(0, 5);
  const rows = terms.length
    ? await db.product.findMany({ where: { published: true, AND: terms.map((t) => ({ name: { contains: t, mode: 'insensitive' as const } })) }, include: { variants: true }, take: 120 })
    : [];
  const items = rows.map(toCard).filter((c) => c.sizes.length);
  return (
    <div className="container-rs py-8">
      <form className="mb-8 flex gap-2"><input name="q" defaultValue={q} placeholder="O que você procura?" className="input" autoFocus /><button className="btn-gold">Buscar</button></form>
      {q && <p className="mb-6 text-sm text-mute">{items.length} resultado(s) para “{q}”</p>}
      <div className="grid grid-cols-2 gap-x-[10px] gap-y-4 md:grid-cols-4 md:gap-x-[14px] lg:grid-cols-5">{items.map((p) => <ProductCard key={p.handle} p={p} />)}</div>
    </div>
  );
}
