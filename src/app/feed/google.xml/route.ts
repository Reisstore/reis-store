// Feed do Google Merchant Center (listagens gratuitas no Google Shopping).
// Um item por tamanho, agrupados por produto (item_group_id). Atualiza sozinho com preço e estoque.
// Marcas listadas em Configurações > Google Shopping ("marcas fora do Google") não entram.
import { db } from '@/lib/db';
import { num } from '@/lib/money';
import { SITE } from '@/lib/config';
import { getSettings } from '@/lib/settings';

export const dynamic = 'force-dynamic';

const BRANDS = ['Nike', 'Adidas', 'New Balance', 'Vans', 'Lacoste', 'Hugo Boss', 'Reserva', 'Colcci', 'Aramis', 'Ellus', 'Ralph Lauren', 'Tommy Hilfiger', 'Calvin Klein', 'Diesel', 'Acostamento', 'TXC', 'Dom', 'Puma', 'Mizuno', 'Asics', 'Fila', 'Converse', 'Armani'];
const ALIAS: Record<string, string> = { hugo: 'Hugo Boss', boss: 'Hugo Boss', ralph: 'Ralph Lauren', polo: '', tommy: 'Tommy Hilfiger', calvin: 'Calvin Klein', new: 'New Balance' };
const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

function brandOf(name: string): string | null {
  const n = norm(name);
  for (const b of BRANDS) if (new RegExp(`\\b${norm(b)}\\b`).test(n)) return b;
  for (const [k, b] of Object.entries(ALIAS)) if (b && new RegExp(`\\b${k}\\b`).test(n)) return b;
  return null;
}

// Categorias do Google (taxonomia oficial, IDs numéricos)
function gCat(paths: string[], name: string) {
  const t = norm(paths.join(' ') + ' ' + name);
  if (/calcado|tenis|sapatenis/.test(t)) return { id: 187, type: 'Calçados' };
  if (/bermuda|short/.test(t)) return { id: 207, type: 'Bermudas e shorts' };
  if (/calca/.test(t)) return { id: 204, type: 'Calças' };
  if (/social|camisa/.test(t) && !/polo|camiseta/.test(t)) return { id: 212, type: 'Camisas sociais' };
  if (/polo/.test(t)) return { id: 212, type: 'Camisas polo' };
  return { id: 212, type: 'Camisetas' };
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const text = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const money = (v: number) => `${v.toFixed(2)} BRL`;

export async function GET() {
  const s = await getSettings();
  const fora = s.gmc_marcas_fora.split(',').map((x) => norm(x.trim())).filter(Boolean);
  const products = await db.product.findMany({
    where: { published: true },
    include: { variants: { orderBy: { position: 'asc' } }, categories: { include: { category: true } } },
    orderBy: { id: 'asc' },
  });
  const items: string[] = [];
  for (const p of products) {
    if (!p.images.length) continue;
    if (!p.variants.some((v) => v.stock === null || v.stock > 0)) continue; // esgotado inteiro: fica fora até voltar
    const n = norm(p.name);
    if (fora.some((b) => new RegExp(`\\b${b}\\b`).test(n))) continue;
    const brand = brandOf(p.name);
    const cat = gCat(p.categories.map((c) => c.category.path), p.name);
    const desc = text(p.descriptionHtml || p.seoDescription || '') || p.name;
    const img = (u: string) => (u.startsWith('http') ? u : SITE.url + u);
    const price = num(p.price);
    const promo = p.promoPrice ? num(p.promoPrice) : null;
    const link = `${SITE.url}/produtos/${p.handle}/`;
    for (const v of p.variants) {
      const stock = v.stock === null || v.stock > 0;
      items.push(`<item>
<g:id>${p.id}-${esc(v.size)}</g:id>
<g:item_group_id>${p.id}</g:item_group_id>
<title>${esc(`${p.name} - Tamanho ${v.size}`.slice(0, 150))}</title>
<description>${esc(desc.slice(0, 4900))}</description>
<link>${esc(link)}</link>
<g:image_link>${esc(img(p.images[0]))}</g:image_link>
${p.images.slice(1, 10).map((i) => `<g:additional_image_link>${esc(img(i))}</g:additional_image_link>`).join('\n')}
<g:availability>${stock ? 'in_stock' : 'out_of_stock'}</g:availability>
<g:price>${money(price)}</g:price>
${promo && promo < price ? `<g:sale_price>${money(promo)}</g:sale_price>` : ''}
<g:condition>new</g:condition>
${brand ? `<g:brand>${esc(brand)}</g:brand>` : ''}
<g:identifier_exists>no</g:identifier_exists>
<g:mpn>${esc(p.sku ?? String(p.id))}</g:mpn>
<g:google_product_category>${cat.id}</g:google_product_category>
<g:product_type>${esc(cat.type)}</g:product_type>
<g:gender>male</g:gender>
<g:age_group>adult</g:age_group>
<g:size>${esc(v.size)}</g:size>
<g:size_system>BR</g:size_system>
</item>`);
    }
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
<channel>
<title>${esc(SITE.name)}</title>
<link>${SITE.url}</link>
<description>Catálogo Reis Store</description>
${items.join('\n')}
</channel>
</rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
}
