import { Prisma } from '@prisma/client';
import { db } from './db';
import { num } from './money';

export type Card = { handle: string; name: string; image: string | null; image2: string | null; price: number; promo: number | null; sizes: string[] };

export function toCard(p: any): Card {
  return {
    handle: p.handle,
    name: p.name,
    image: p.images?.[0] ?? null,
    image2: p.images?.[1] ?? null,
    price: num(p.price),
    promo: p.promoPrice ? num(p.promoPrice) : null,
    sizes: (p.variants ?? []).filter((v: any) => v.stock === null || v.stock > 0).map((v: any) => v.size),
  };
}

const inCat = (path: string) => ({ OR: [{ path }, { path: { startsWith: path + '/' } }] });

const cardSelect = { handle: true, name: true, images: true, price: true, promoPrice: true, variants: { orderBy: { position: 'asc' as const } } };

export async function menu() {
  return db.category.findMany({
    where: { parentId: null, visible: true },
    orderBy: [{ position: 'asc' }, { name: 'asc' }],
    include: { children: { where: { visible: true }, orderBy: { name: 'asc' }, include: { children: { where: { visible: true }, orderBy: { name: 'asc' } } } } },
  });
}

export async function productsInCategory(path: string, sort = 'relevancia', size?: string) {
  const orderBy: Prisma.ProductOrderByWithRelationInput =
    sort === 'menor' ? { price: 'asc' } : sort === 'maior' ? { price: 'desc' } : sort === 'novos' ? { createdAt: 'desc' } : { featured: 'desc' };
  const rows = await db.product.findMany({
    where: { published: true, categories: { some: { category: inCat(path) } } },
    select: cardSelect,
    orderBy: [orderBy, { id: 'asc' }],
  });
  const cards = rows.map(toCard).filter((c) => c.sizes.length > 0);
  return size ? cards.filter((c) => c.sizes.includes(size)) : cards;
}

export async function latest(path: string, take = 8) {
  const rows = await db.product.findMany({
    where: { published: true, categories: { some: { category: inCat(path) } } },
    select: cardSelect,
    orderBy: [{ featured: 'desc' }, { id: 'desc' }],
    take: take * 2,
  });
  return rows.map(toCard).filter((c) => c.sizes.length > 0).slice(0, take);
}

// Produtos por handle, na ordem pedida (seções da home).
export async function byHandles(handles: string[]) {
  if (!handles.length) return [];
  const rows = await db.product.findMany({ where: { published: true, handle: { in: handles } }, select: cardSelect });
  const map = new Map(rows.map((r) => [r.handle, toCard(r)]));
  return handles.map((h) => map.get(h)).filter((c): c is Card => !!c && c.sizes.length > 0);
}
