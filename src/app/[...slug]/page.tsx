import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { db } from '@/lib/db';
import { productsInCategory } from '@/lib/catalog';
import ProductCard from '@/components/ProductCard';
import CategoryTools from '@/components/CategoryTools';
import Crumbs from '@/components/Crumbs';

type P = { params: { slug: string[] }; searchParams: { ordem?: string; tamanho?: string } };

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
  return { title: r.cat.name, description: r.cat.description ?? `${r.cat.name} na Reis Store. 10% off no Pix ou em até 12x no cartão.`, alternates: { canonical: `/${r.cat.path}/` } };
}

export default async function Page({ params, searchParams }: P) {
  const r = await resolve(params.slug);
  if (!r) notFound();
  if (r.kind === 'page') {
    return (
      <div className="container-rs py-8 md:py-10">
        <Crumbs items={[{ name: 'Início', href: '/' }, { name: r.page.title }]} />
        <h1 className="mb-6 mt-3 text-[26px] font-semibold tracking-[.04em] md:text-[34px]">{r.page.title}</h1>
        <div className="prose-rs max-w-[900px] text-[14px]" dangerouslySetInnerHTML={{ __html: r.page.html }} />
      </div>
    );
  }
  const { cat } = r;
  const all = await productsInCategory(cat.path, searchParams.ordem);
  const sizes = Array.from(new Set(all.flatMap((p) => p.sizes)));
  const items = searchParams.tamanho ? all.filter((p) => p.sizes.includes(searchParams.tamanho!)) : all;
  const crumbs = [cat.parent?.parent, cat.parent, cat].filter(Boolean) as { name: string; path: string }[];
  return (
    <div className="container-rs py-6 md:py-8">
      <Crumbs items={[{ name: 'Início', href: '/' }, ...crumbs.map((c, i) => ({ name: c.name, href: i < crumbs.length - 1 ? `/${c.path}/` : undefined }))]} />
      <h1 className="mt-3 text-[26px] font-semibold tracking-[.06em] md:text-[34px]">{cat.name}</h1>
      {cat.description && <p className="mt-2 max-w-[1000px] text-[13px] md:text-[14px]">{cat.description}</p>}
      <div className="relative mb-5 mt-7">
        <Suspense><CategoryTools sizes={sizes} subs={cat.children.map((c) => ({ name: c.name, path: c.path }))} /></Suspense>
      </div>
      {items.length === 0 ? <p className="py-20 text-center text-neutral-500">Nenhum produto disponível nesta categoria no momento.</p> : (
        <div className="grid grid-cols-2 gap-x-[10px] gap-y-4 md:grid-cols-4 md:gap-x-[14px] lg:grid-cols-5">{items.map((p) => <ProductCard key={p.handle} p={p} />)}</div>
      )}
    </div>
  );
}
