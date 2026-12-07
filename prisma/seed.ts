/* Importa o catálogo exportado da Nuvemshop (data/catalogo.json + data/paginas.json). Pode rodar várias vezes. */
import { PrismaClient } from '@prisma/client';
import fs from 'node:fs';
import path from 'node:path';

const url = process.env.DATABASE_URL || (process.env.NETLIFY_DB_URL || process.env.NETLIFY_DATABASE_URL);
const db = new PrismaClient(url ? { datasources: { db: { url } } } : undefined);
const root = process.cwd();
const catalogo = JSON.parse(fs.readFileSync(path.join(root, 'data/catalogo.json'), 'utf8'));
const paginas = JSON.parse(fs.readFileSync(path.join(root, 'data/paginas.json'), 'utf8'));

const RENAME: Record<string, string> = { sarja1: 'sarja', linho1: 'linho', jeans1: 'jeans' };
const ORDER = ['calcados', 'camisetas-polo', 'camisas-sociais', 'bermudas', 'calca-jeans', 'camisetas-basicas', 'sessao-feminina'];
const SIZE_ORDER = ['PP', 'P', 'M', 'G', 'GG', 'XG', 'G1', 'G2', 'G3', 'U', 'ÚNICO'];

function catPath(url: string) {
  const p = new URL(url).pathname.replace(/^\/|\/$/g, '').split('/').map((s) => RENAME[s] ?? s);
  return p.join('/');
}
function sizeKey(s: string) {
  const i = SIZE_ORDER.indexOf(s.toUpperCase());
  if (i >= 0) return i;
  const n = parseFloat(s);
  return isNaN(n) ? 999 : 100 + n;
}
function refFromName(name: string) {
  const m = name.match(/Ref (\d+)/);
  return m ? `DM-${m[1]}` : null;
}

async function upsertCategory(name: string, p: string, parentId: number | null) {
  const top = p.split('/')[0];
  const position = ORDER.indexOf(top) >= 0 && !p.includes('/') ? ORDER.indexOf(top) : 50;
  return db.category.upsert({
    where: { path: p },
    update: { name, parentId },
    create: { name, path: p, parentId, position },
  });
}

async function main() {
  // Proteção: não sobrescreve edições feitas no painel. Para reimportar tudo: SEED_FORCE=1
  if (!process.env.SEED_FORCE && (await db.product.count()) > 0) {
    console.log('Banco já tem produtos — importação ignorada (use SEED_FORCE=1 para forçar).');
    return;
  }
  // páginas institucionais
  for (const pg of paginas.filter((x: any) => x.type === 'pagina')) {
    const slug = new URL(pg.url).pathname.replace(/^\/|\/$/g, '');
    await db.page.upsert({ where: { slug }, update: { title: pg.h1, html: pg.html }, create: { slug, title: pg.h1, html: pg.html } });
  }

  let n = 0;
  for (const p of catalogo) {
    if (p.error) continue;
    // categorias (cadeia do breadcrumb)
    const catIds: number[] = [];
    let parentId: number | null = null;
    for (const [cname, curl] of p.categories as [string, string][]) {
      const cp = catPath(curl);
      if (cp.startsWith('black-week')) continue;
      const c = await upsertCategory(cname.trim(), cp, parentId);
      parentId = c.id;
      catIds.push(c.id);
    }
    // preço cheio: a Black acabou, então volta para o maior entre preço e preço riscado
    const prices = p.variants.map((v: any) => Math.max(v.price ?? 0, v.compare ?? 0));
    const price = Math.max(...prices);
    const variants = [...p.variants]
      .filter((v: any) => v.size)
      .sort((a: any, b: any) => sizeKey(a.size) - sizeKey(b.size))
      .map((v: any, i: number) => ({
        size: String(v.size),
        stock: v.available === false ? 0 : typeof v.stock === 'number' ? v.stock : null,
        position: i,
      }));
    const data = {
      name: p.name,
      descriptionHtml: (p.description_html || '').replace(/https?:\/\/reisstoremg\.com/g, ''),
      seoTitle: p.seo_title,
      seoDescription: p.seo_description,
      price,
      promoPrice: null,
      images: p.local_images?.length ? p.local_images : p.images,
      sku: refFromName(p.name),
      published: true,
    };
    const prod = await db.product.upsert({ where: { handle: p.handle }, update: data, create: { handle: p.handle, ...data } });
    await db.variant.deleteMany({ where: { productId: prod.id } });
    if (variants.length) await db.variant.createMany({ data: variants.map((v: any) => ({ ...v, productId: prod.id })) });
    await db.productCategory.deleteMany({ where: { productId: prod.id } });
    if (catIds.length) await db.productCategory.createMany({ data: catIds.map((categoryId) => ({ productId: prod.id, categoryId })), skipDuplicates: true });
    n++;
  }
  console.log(`Importados ${n} produtos, ${await db.category.count()} categorias, ${await db.page.count()} páginas.`);
}

main().finally(() => db.$disconnect());
