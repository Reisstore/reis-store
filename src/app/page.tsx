import Link from 'next/link';
import Slider from '@/components/Slider';
import ProductCard from '@/components/ProductCard';
import { latest } from '@/lib/catalog';
import { getSettings, n } from '@/lib/settings';
import { brl } from '@/lib/money';

const SECTIONS = [
  { path: 'calcados', title: 'Calçados', kicker: 'Os mais pedidos' },
  { path: 'camisetas-polo', title: 'Camisetas Polo', kicker: 'Casual de luxo' },
  { path: 'camisas-sociais', title: 'Camisas', kicker: 'Para todas as ocasiões' },
  { path: 'bermudas', title: 'Bermudas', kicker: 'Conforto com estilo' },
];

export default async function Home() {
  const slides = [
    { desktop: '/banners/slide-1.jpg', mobile: '/banners/slide-4.jpg', href: '/calcados/' },
    { desktop: '/banners/slide-2.jpg', mobile: '/banners/slide-5.jpg', href: '/camisetas-polo/' },
    { desktop: '/banners/slide-3.jpg', mobile: '/banners/slide-6.jpg', href: '/produtos/' },
  ];
  const freeMin = n((await getSettings()).frete_gratis_min);
  const data = await Promise.all(SECTIONS.map((s) => latest(s.path, 8)));
  return (
    <>
      <Slider slides={slides} />
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-6 text-center text-xs md:grid-cols-4">
          {[['💳', '12x no cartão', 'parcele suas compras'], ['⚡', '10% off no Pix', 'desconto automático'], freeMin > 0 ? ['🚛', 'Frete grátis', `acima de ${brl(freeMin)}`] : ['🚛', 'Envio rápido', 'para todo o Brasil'], ['🔒', 'Compra segura', 'pagamento protegido']].map(([i, t, s]) => (
            <div key={t}><div className="text-xl">{i}</div><b className="block uppercase tracking-wider">{t}</b><span className="text-mute">{s}</span></div>
          ))}
        </div>
      </section>
      {SECTIONS.map((s, k) => data[k].length > 0 && (
        <section key={s.path} className="mx-auto max-w-7xl px-4 pt-14">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <p className="font-serif text-lg italic text-gold">{s.kicker}</p>
              <h2 className="text-2xl font-extrabold uppercase tracking-wide md:text-3xl">{s.title}</h2>
            </div>
            <Link href={`/${s.path}/`} className="text-xs font-bold uppercase tracking-wider text-gold hover:underline">Ver todos →</Link>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
            {data[k].map((p) => <ProductCard key={p.handle} p={p} />)}
          </div>
        </section>
      ))}
    </>
  );
}
