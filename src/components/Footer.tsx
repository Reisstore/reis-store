import Link from 'next/link';
import { SITE } from '@/lib/config';
export default function Footer({ pages }: { pages: { slug: string; title: string }[] }) {
  return (
    <footer className="mt-20 border-t border-line bg-panel">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-4">
        <div>
          <img src="/logo.png" alt="Reis Store" className="mb-4 h-12" />
          <p className="text-sm text-mute">Casual de luxo para o seu dia a dia. Tênis e polos com envio para todo o Brasil.</p>
        </div>
        <div>
          <h3 className="mb-3 text-xs font-extrabold uppercase tracking-widest text-gold">Institucional</h3>
          {pages.map((p) => <Link key={p.slug} href={`/${p.slug}/`} className="block py-1 text-sm text-mute hover:text-cream">{p.title}</Link>)}
        </div>
        <div>
          <h3 className="mb-3 text-xs font-extrabold uppercase tracking-widest text-gold">Atendimento</h3>
          <a href={`https://wa.me/${SITE.whatsapp}`} className="block py-1 text-sm text-mute hover:text-cream">WhatsApp: (35) 99759-6844</a>
          <a href={SITE.instagram} className="block py-1 text-sm text-mute hover:text-cream">Instagram</a>
        </div>
        <div>
          <h3 className="mb-3 text-xs font-extrabold uppercase tracking-widest text-gold">Pagamento</h3>
          <p className="text-sm text-mute">Pix com 10% de desconto<br />Cartão em até 12x<br />Pagamento seguro via Mercado Pago</p>
        </div>
      </div>
      <p className="border-t border-line py-5 text-center text-xs text-mute">© {new Date().getFullYear()} Reis Store. Todos os direitos reservados.</p>
    </footer>
  );
}
