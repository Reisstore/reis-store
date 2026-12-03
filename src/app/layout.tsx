import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import CartDrawer from '@/components/CartDrawer';
import { CartProvider } from '@/components/CartProvider';
import { menu } from '@/lib/catalog';
import { db } from '@/lib/db';
import { SITE } from '@/lib/config';
import { getSettings, n } from '@/lib/settings';
import { PIX_DESCONTO } from '@/lib/money';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: '%s | Reis Store' },
  description: SITE.description,
  openGraph: { siteName: SITE.name, locale: 'pt_BR', type: 'website' },
  icons: { icon: '/logo.png' },
};
export const dynamic = 'force-dynamic'; // sem banco no build do Docker; consultas são leves

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [m, pages, s] = await Promise.all([menu(), db.page.findMany({ select: { slug: true, title: true }, orderBy: { id: 'asc' } }), getSettings()]);
  const freeMin = n(s.frete_gratis_min);
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-ink text-cream">
        <CartProvider>
          <Header menu={m} freeMin={freeMin} />
          <main>{children}</main>
          <Footer pages={pages} />
          <CartDrawer freeMin={freeMin} pixPct={PIX_DESCONTO} />
          <WhatsAppButton />
        </CartProvider>
        {process.env.GTM_ID && (
          <script dangerouslySetInnerHTML={{ __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${process.env.GTM_ID}');` }} />
        )}
      </body>
    </html>
  );
}
