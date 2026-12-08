import { db } from '@/lib/db';
import { toCard } from '@/lib/catalog';
import ProductCard from '@/components/ProductCard';
export const metadata = { title: 'Todos os produtos' };
export default async function All() {
  const rows = await db.product.findMany({ where: { published: true }, include: { variants: { orderBy: { position: 'asc' } } }, orderBy: [{ featured: 'desc' }, { id: 'desc' }] });
  const items = rows.map(toCard).filter((c) => c.sizes.length);
  return (
    <div className="container-rs py-8">
      <h1 className="mb-6 text-[26px] font-semibold tracking-[.06em] md:text-[34px]">Todos os produtos</h1>
      <div className="grid grid-cols-2 gap-x-[10px] gap-y-4 md:grid-cols-4 md:gap-x-[14px] lg:grid-cols-5">{items.map((p) => <ProductCard key={p.handle} p={p} />)}</div>
    </div>
  );
}
