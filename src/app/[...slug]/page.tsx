import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { db } from '@/lib/db';
import { productsInCategory } from '@/lib/catalog';
import ProductCard from '@/components/ProductCard';
import SortSelect from '@/components/SortSelect';

type P = { params: { slug: string[] }; searchParams: { ordem?: string } };

async function resolve(slug: string[]) {
  const path = slug.join('/');
  const cat = await db.category.findUnique({ where: { path }, include: { children: { where: { visible: true }, orderBy: { name: 'asc' } }, parent: { include: { parent: true } } } });
  if (cat) return { kind: 'cat' as const, cat };
  if (slug.length === 1) {
    const page = await db.page.findUnique({ where: { slug: slug[0] } });
    if (page) return { kind: 'page' as const, page };
  }
  return null;
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const r = await resolve(params.slug);
  if (!r) return {};
  if (r.kind === 'page') return { title: r.page.title, alternates: { canonical: `/${r.page.slug}/` } };
  return { title: r.cat.name, description: `${r.cat.name} na Reis Store. 10% off no Pix ou em até 12x no cartão.`, alternates: { canonical: `/${r.cat.path}/` } };
}

export default async function Page({ params, searchParams }: P) {
  const r = await resolve(params.slug);
  if (!r) notFound();
  if (r.kind === 'page') {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="mb-6 text-3xl font-extrabold uppercase tracking-wide">{r.page.title}</h1>
        <div className="prose-rs" dangerouslySetInnerHTML={{ __html: r.page.html }} />
      </div>
    );
  }
  const { cat } = r;
  const items = await productsInCategory(cat.path, searchParams.ordem);
  const crumbs = [cat.parent?.parent, cat.parent, cat].filter(Boolean) as { name: string; path: string }[];
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <nav className="mb-4 text-xs text-mute"><Link href="/">Início</Link>{crumbs.map((c) => <span key={c.path}> / <Link href={`/${c.path}/`} className="hover:text-gold">{c.name}</Link></span>)}</nav>
      <h1 className="text-3xl font-extrabold uppercase tracking-wide">{cat.name}</h1>
      {cat.children.length > 0 && (
        <div className="scrollbar-none -mx-4 mt-5 flex gap-2 overflow-x-auto px-4">
          {cat.children.map((c) => <Link key={c.id} href={`/${c.path}/`} className="shrink-0 rounded-full border border-line px-4 py-2 text-xs font-bold uppercase tracking-wider hover:border-gold hover:text-gold">{c.name}</Link>)}
        </div>
      )}
      <div className="mb-6 mt-6 flex items-center justify-between border-y border-line py-3 text-xs text-mute">
        <span>{items.length} produtos</span>
        <SortSelect value={searchParams.ordem ?? 'relevancia'} />
      </div>
      {items.length === 0 ? <p className="py-20 text-center text-mute">Nenhum produto disponível nesta categoria no momento.</p> : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4">{items.map((p) => <ProductCard key={p.handle} p={p} />)}</div>
      )}
    </div>
  );
}
