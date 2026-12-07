import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { db } from '@/lib/db';
import { brl, num, pixPrice, PIX_DESCONTO } from '@/lib/money';
import { toCard } from '@/lib/catalog';
import { SITE } from '@/lib/config';
import { getSettings, n } from '@/lib/settings';
import ShippingEstimate from '@/components/ShippingEstimate';
import Gallery from '@/components/Gallery';
import BuyBox from '@/components/BuyBox';
import ProductCard from '@/components/ProductCard';

type P = { params: { handle: string } };
const get = (handle: string) =>
  db.product.findUnique({
    where: { handle },
    include: { variants: { orderBy: { position: 'asc' } }, categories: { include: { category: true } } },
  });

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = await get(params.handle);
  if (!p) return {};
  return {
    title: p.seoTitle ? { absolute: p.seoTitle } : p.name,
    description: p.seoDescription || `${p.name} na Reis Store. ${PIX_DESCONTO}% off no Pix ou em até 12x.`,
    alternates: { canonical: `/produtos/${p.handle}/` },
    openGraph: { images: p.images.slice(0, 1), type: 'website' },
  };
}

export default async function Product({ params }: P) {
  const p = await get(params.handle);
  if (!p || !p.published) notFound();
  const price = num(p.promoPrice ?? p.price);
  const compare = p.promoPrice ? num(p.price) : null;
  const cats = p.categories.map((c) => c.category).sort((a, b) => a.path.length - b.path.length);
  const deepest = cats[cats.length - 1];
  const related = deepest
    ? (await db.product.findMany({
        where: { published: true, id: { not: p.id }, categories: { some: { categoryId: deepest.id } } },
        include: { variants: true }, take: 12,
      })).map(toCard).filter((c) => c.sizes.length).slice(0, 4)
    : [];
  const freeMin = n((await getSettings()).frete_gratis_min);
  const inStock = p.variants.some((v) => v.stock === null || v.stock > 0);
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'Product', name: p.name, image: p.images.map((i) => SITE.url + i), sku: p.sku ?? String(p.id),
    offers: { '@type': 'Offer', priceCurrency: 'BRL', price: price.toFixed(2), availability: inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock', url: `${SITE.url}/produtos/${p.handle}/` },
  };
  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="mb-4 text-xs text-mute"><Link href="/">Início</Link>{cats.map((c) => <span key={c.id}> / <Link href={`/${c.path}/`} className="hover:text-gold">{c.name}</Link></span>)}</nav>
      <div className="grid gap-8 md:grid-cols-2 md:gap-12">
        <Gallery images={p.images} name={p.name} />
        <div>
          <h1 className="text-2xl font-extrabold leading-tight md:text-3xl">{p.name}</h1>
          <div className="mt-4">
            {compare && <span className="mr-2 text-sm text-mute line-through">{brl(compare)}</span>}
            <span className="text-3xl font-extrabold">{brl(price)}</span>
            <p className="mt-1 text-sm font-bold text-gold">{brl(pixPrice(price))} no Pix ({PIX_DESCONTO}% off)</p>
            <p className="text-sm text-mute">ou 12x de {brl(price / 12)} no cartão</p>
          </div>
          <BuyBox
            product={{ handle: p.handle, name: p.name, price, image: p.images[0] ?? null }}
            variants={p.variants.map((v) => ({ id: v.id, size: v.size, available: v.stock === null || v.stock > 0 }))}
            whatsapp={SITE.whatsapp}
          />
          <ShippingEstimate variantId={p.variants.find((v) => v.stock === null || v.stock > 0)?.id ?? null} />
          <ul className="mt-6 space-y-2 rounded-xl border border-line p-4 text-sm text-mute">
            {freeMin > 0 && <li>🚛 Frete grátis acima de {brl(freeMin)}</li>}
            <li>🔁 Troca fácil em até 7 dias — veja a <Link href="/trocas-e-devolucoes/" className="text-gold underline">política de trocas</Link></li>
            <li>📏 Dúvida no tamanho? <Link href="/guia-de-tamanhos/" className="text-gold underline">Guia de tamanhos</Link></li>
            <li>🔒 Pagamento seguro via Mercado Pago</li>
          </ul>
          {p.descriptionHtml && (
            <div className="mt-8">
              <h2 className="mb-3 text-xs font-extrabold uppercase tracking-widest text-gold">Descrição</h2>
              <div className="prose-rs" dangerouslySetInnerHTML={{ __html: p.descriptionHtml }} />
            </div>
          )}
        </div>
      </div>
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 text-xl font-extrabold uppercase tracking-wide">Você também pode gostar</h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">{related.map((r) => <ProductCard key={r.handle} p={r} />)}</div>
        </section>
      )}
    </div>
  );
}
