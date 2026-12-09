import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { db } from '@/lib/db';
import { brl, num } from '@/lib/money';
import { payDiscounts } from '@/lib/discounts';
import { toCard } from '@/lib/catalog';
import { SITE } from '@/lib/config';
import { getSettings, n } from '@/lib/settings';
import ShippingEstimate from '@/components/ShippingEstimate';
import Gallery from '@/components/Gallery';
import BuyBox from '@/components/BuyBox';
import ProductCarousel from '@/components/ProductCarousel';
import PaymentDetails from '@/components/PaymentDetails';
import ShareButton from '@/components/ShareButton';
import Crumbs from '@/components/Crumbs';
import { Check, Truck } from '@/components/icons';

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
    description: p.seoDescription || `${p.name} na Reis Store. ${(await payDiscounts()).pix}% off no Pix ou em até 12x.`,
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
        include: { variants: { orderBy: { position: 'asc' } } }, take: 16,
      })).map(toCard).filter((c) => c.sizes.length).slice(0, 12)
    : [];
  const st = await getSettings();
  const freeMin = n(st.frete_gratis_min);
  const localFree = st.entrega_local_ativa === '1' ? n(st.entrega_local_gratis_min) : 0;
  const inStock = p.variants.some((v) => v.stock === null || v.stock > 0);
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'Product', name: p.name, image: p.images.map((i) => SITE.url + i), sku: p.sku ?? String(p.id),
    offers: { '@type': 'Offer', priceCurrency: 'BRL', price: price.toFixed(2), availability: inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock', url: `${SITE.url}/produtos/${p.handle}/` },
  };
  const off = compare && compare > price ? Math.round((1 - price / compare) * 100) : 0;
  const crumbs = [{ name: 'Início', href: '/' }, ...cats.map((c) => ({ name: c.name, href: `/${c.path}/` })), { name: p.name }];
  return (
    <div className="container-rs pb-16 pt-6 md:pt-7">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="grid gap-6 md:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] md:gap-12">
        <Gallery images={p.images} name={p.name} />
        <div className="md:pt-4">
          <Crumbs items={crumbs} />
          <h1 className="mt-4 text-[22px] font-semibold leading-[1.25] tracking-[.06em] md:text-[28px]">{p.name}</h1>
          <div className="mt-5 flex items-baseline gap-2">
            <span className="font-exa text-[20px] font-semibold tracking-[.04em] md:text-[22px]">{brl(price)}</span>
            {off > 0 && <span className="text-[13px] text-accent">-{off}% OFF</span>}
          </div>
          {compare && <p className="font-exa text-[16px] text-neutral-500 line-through">{brl(compare)}</p>}
          <p className="mt-1.5 flex items-center gap-1 text-[13px] font-medium text-ok"><Check size={13} /> Enviamos em até 5 dias úteis após a confirmação do pagamento</p>
          <PaymentDetails price={price} />
          {freeMin > 0 && <p className="mt-6 flex items-center gap-2 text-[14px]"><Truck size={20} className="text-accent" /><span><span className="text-accent">Frete grátis</span> a partir de {brl(freeMin)}</span></p>}
          {localFree > 0 && <p className="mt-1.5 pl-7 text-[13px] text-neutral-700">🛵 Pouso Alegre e região (até 50 km): <b className="font-semibold">entrega própria grátis</b> acima de {brl(localFree)}</p>}
          <BuyBox
            product={{ handle: p.handle, name: p.name, price, image: p.images[0] ?? null }}
            variants={p.variants.map((v) => ({ id: v.id, size: v.size, available: v.stock === null || v.stock > 0, stock: v.stock }))}
            whatsapp={SITE.whatsapp}
          />
          <ShippingEstimate variantId={p.variants.find((v) => v.stock === null || v.stock > 0)?.id ?? null} />
        </div>
      </div>
      {p.descriptionHtml && (
        <section className="mt-16 md:mt-24">
          <h2 className="mb-5 text-[16px] font-semibold tracking-[.04em]">Descrição</h2>
          <div className="prose-rs" dangerouslySetInnerHTML={{ __html: p.descriptionHtml }} />
          <ShareButton title={p.name} />
        </section>
      )}
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-5 text-[18px] font-semibold tracking-[.04em]">Produtos similares</h2>
          <ProductCarousel items={related} />
        </section>
      )}
    </div>
  );
}
