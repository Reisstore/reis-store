// Compara a coleta da DOMM (ref → tamanhos disponíveis) com os produtos DOMM da loja (SKU "DM-<ref>").
// Regra: tem na DOMM e está 0 aqui → 3 · não tem na DOMM e está > 0 aqui → 0 · estoque ilimitado (null) não mexe.
import { db } from './db';

export const DOMM_STOCK = 3;

export type DommDiff = Awaited<ReturnType<typeof dommDiff>>;

export async function dommDiff(data: Record<string, string[]>) {
  const products = await db.product.findMany({
    where: { sku: { startsWith: 'DM-' } },
    select: { id: true, name: true, sku: true, published: true, variants: { orderBy: { position: 'asc' }, select: { id: true, size: true, stock: true, position: true } } },
    orderBy: { name: 'asc' },
  });
  const changes: { variantId: number; productId: number; ref: string; name: string; size: string; from: number; to: number }[] = [];
  const missing: { productId: number; ref: string; name: string; sizes: { variantId: number; size: string; stock: number }[] }[] = [];
  const newSizes: { productId: number; ref: string; name: string; size: string; position: number }[] = [];
  let found = 0;
  for (const p of products) {
    const ref = (p.sku ?? '').slice(3);
    const av = data[ref];
    if (!av) {
      const sizes = p.variants.filter((v) => v.stock !== null && v.stock > 0).map((v) => ({ variantId: v.id, size: v.size, stock: v.stock as number }));
      if (sizes.length) missing.push({ productId: p.id, ref, name: p.name, sizes });
      continue;
    }
    found++;
    const has = new Set(av.map((s) => s.toUpperCase()));
    for (const v of p.variants) {
      if (v.stock === null) continue;
      const on = has.has(v.size.toUpperCase());
      if (on && v.stock === 0) changes.push({ variantId: v.id, productId: p.id, ref, name: p.name, size: v.size, from: 0, to: DOMM_STOCK });
      if (!on && v.stock > 0) changes.push({ variantId: v.id, productId: p.id, ref, name: p.name, size: v.size, from: v.stock, to: 0 });
    }
    const mine = new Set(p.variants.map((v) => v.size.toUpperCase()));
    let pos = Math.max(0, ...p.variants.map((v) => v.position));
    for (const s of av) if (!mine.has(s.toUpperCase())) newSizes.push({ productId: p.id, ref, name: p.name, size: s, position: ++pos });
  }
  return { total: products.length, found, read: Object.keys(data).length, changes, missing, newSizes };
}

export async function applyDomm(diff: DommDiff, opts: { zerarSumidos: boolean; criarTamanhos: boolean }) {
  const ops = diff.changes.map((c) => db.variant.update({ where: { id: c.variantId }, data: { stock: c.to } }));
  if (opts.zerarSumidos) for (const m of diff.missing) for (const s of m.sizes) ops.push(db.variant.update({ where: { id: s.variantId }, data: { stock: 0 } }));
  const creates = opts.criarTamanhos ? diff.newSizes.map((n) => db.variant.create({ data: { productId: n.productId, size: n.size, stock: DOMM_STOCK, position: n.position } })) : [];
  await db.$transaction([...ops, ...creates]);
  return { atualizados: ops.length, criados: creates.length };
}
