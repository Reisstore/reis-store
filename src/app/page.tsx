import Link from 'next/link';
import Slider from '@/components/Slider';
import ProductCarousel from '@/components/ProductCarousel';
import { byHandles } from '@/lib/catalog';
import { db } from '@/lib/db';
import { SITE } from '@/lib/config';
import { HERO, SECTIONS, CAT_BANNERS, PROMO_BANNERS, INSTITUTIONAL, TESTIMONIALS } from '@/lib/home';

function Products({ title, items }: { title: string; items: Awaited<ReturnType<typeof byHandles>> }) {
  if (!items.length) return null;
  return (
    <section className="bg-panel py-[22px] md:py-[24px]">
      <div className="container-rs md:px-[57px] lg:px-[15px]">
        <h2 className="mb-5 mt-1 text-center text-[17px] font-semibold tracking-[.04em] md:mb-[22px] md:text-[20px]">{title}</h2>
        <ProductCarousel items={items} />
      </div>
    </section>
  );
}

export default async function Home() {
  const keys = Object.keys(SECTIONS);
  const [lists, cats] = await Promise.all([
    Promise.all(keys.map((k) => byHandles(SECTIONS[k].handles))),
    db.category.findMany({ where: { path: { in: CAT_BANNERS.map((c) => c.path) }, visible: true }, select: { path: true } }),
  ]);
  const L = Object.fromEntries(keys.map((k, i) => [k, lists[i]]));
  const catSet = new Set(cats.map((c) => c.path));
  const banners = CAT_BANNERS.filter((b) => catSet.has(b.path));
  const wa = `https://wa.me/${SITE.whatsapp}`;
  return (
    <>
      <Slider slides={HERO} />
      <div className="pt-6 md:pt-8 bg-panel" />
      <Products title={SECTIONS.alta.title} items={L.alta} />
      <Products title={SECTIONS.polos.title} items={L.polos} />
      <Products title={SECTIONS.luxo.title} items={L.luxo} />
      <div className="bg-panel pb-6" />

      {banners.length > 0 && (
        <section className="container-rs py-10 md:py-14">
          <div className={`grid gap-3 md:gap-[14px] ${banners.length === 4 ? 'grid-cols-2 md:grid-cols-4' : 'grid-cols-1 sm:grid-cols-3'}`}>
            {banners.map((b) => (
              <Link key={b.path} href={`/${b.path}/`} className="group relative block aspect-[4/5] overflow-hidden bg-neutral-200">
                <img src={b.img} alt={b.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-center text-white md:p-6">
                  <h3 className="text-[16px] font-semibold tracking-[.04em] md:text-[20px]">{b.title}</h3>
                  <span className="mt-3 inline-block border border-white px-5 py-2 text-[12px] tracking-[.08em] transition group-hover:bg-white group-hover:text-black">VER MAIS</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="container-rs py-12 text-center md:py-16">
        <p className="text-[13px] tracking-[.04em] md:text-[15px]">{INSTITUTIONAL.kicker}</p>
        <h2 className="mx-auto mt-3 max-w-[680px] text-[26px] font-semibold leading-[1.2] tracking-[.04em] md:text-[40px]">{INSTITUTIONAL.title}</h2>
        <p className="mx-auto mt-4 max-w-[720px] text-[14px] leading-relaxed md:text-[16px]">{INSTITUTIONAL.text}</p>
        <a href={wa} target="_blank" rel="noopener" className="mt-6 inline-block bg-black px-4 py-2 text-[13px] text-white hover:bg-neutral-800">{INSTITUTIONAL.cta}</a>
      </section>

      <Products title={SECTIONS.destaques.title} items={L.destaques} />
      <div className="bg-panel pb-6" />

      <section className="bg-black py-12 text-white md:py-16">
        <div className="container-rs">
          <h2 className="text-center text-[20px] font-bold uppercase tracking-[.04em] md:text-[26px]">Quem comprou, aprovou</h2>
          <p className="mt-1 text-center text-[14px] text-neutral-300">Depoimentos de clientes da Reis Store.</p>
          <div className="mx-auto mt-4 h-px w-8 bg-neutral-600" />
          <div className="mx-auto mt-10 grid max-w-[1000px] gap-10 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <figure key={t.name} className="flex flex-col items-center text-center">
                <span className="grid h-14 w-14 place-items-center rounded-full border border-neutral-600 bg-neutral-800 font-exa text-[20px] font-semibold">{t.name.charAt(0)}</span>
                <blockquote className="mt-5 max-w-[280px] text-[14px] leading-relaxed text-neutral-100">“{t.text}”</blockquote>
                <figcaption className="mt-4 text-[14px] text-neutral-300">{t.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="container-rs pb-12 md:pb-16">
        <div className="grid gap-3 md:grid-cols-2 md:gap-[14px]">
          {PROMO_BANNERS.map((b) => (
            <a key={b.img} href={b.href} {...(b.href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})} className="block overflow-hidden">
              <img src={b.img} alt={b.alt} loading="lazy" className="h-auto w-full transition duration-700 hover:scale-[1.02]" />
            </a>
          ))}
        </div>
      </section>

      <div className="bg-panel pt-6" />
      <Products title={SECTIONS.lancamentos.title} items={L.lancamentos} />
      <div className="bg-panel pb-8" />
    </>
  );
}
