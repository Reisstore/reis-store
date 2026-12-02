import { db } from '@/lib/db';
import { toCard } from '@/lib/catalog';
import ProductCard from '@/components/ProductCard';
export const metadata = { title: 'Todos os produtos' };
export default async function All() {
  const rows = await db.product.findMany({ where: { published: true }, include: { variants: { orderBy: { position: 'asc' } } }, orderBy: [{ featured: 'desc' }, { id: 'desc' }] });
  const items = rows.map(toCard).filter((c) => c.sizes.length);
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="mb-6 text-3xl font-extrabold uppercase tracking-wide">Todos os produtos</h1>
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4">{items.map((p) => <ProductCard key={p.handle} p={p} />)}</div>
    </div>
  );
}
