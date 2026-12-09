import type { Metadata } from 'next';
import '@fontsource/lexend/300.css';
import '@fontsource/lexend/400.css';
import '@fontsource/lexend/500.css';
import '@fontsource/lexend/600.css';
import '@fontsource/lexend-exa/400.css';
import '@fontsource/lexend-exa/600.css';
import './globals.css';
import { headers } from 'next/headers';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import CartDrawer from '@/components/CartDrawer';
import CookieNotice from '@/components/CookieNotice';
import { CartProvider } from '@/components/CartProvider';
import { buildNav, welcomeCoupon } from '@/lib/nav';
import { SITE } from '@/lib/config';
import { getSettings, n } from '@/lib/settings';
import { payDiscounts } from '@/lib/discounts';
import { PayProvider } from '@/components/PayProvider';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: '%s | Reis Store' },
  description: SITE.description,
  openGraph: { siteName: SITE.name, locale: 'pt_BR', type: 'website' },
  icons: { icon: '/logo.png' },
};
export const dynamic = 'force-dynamic';

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const path = headers().get('x-pathname') ?? '';
  if (path.startsWith('/admin')) {
    return <html lang="pt-BR"><body className="min-h-screen bg-[#f6f6f7] text-black">{children}</body></html>;
  }
  const [nav, s, welcome, pay] = await Promise.all([buildNav(), getSettings(), welcomeCoupon(), payDiscounts()]);
  const freeMin = n(s.frete_gratis_min);
  const localFree = s.entrega_local_ativa === '1' ? n(s.entrega_local_gratis_min) : 0;
  const adbar = [...(welcome ? [welcome.adbar] : []), ...SITE.adbar(freeMin, pay.pix, pay.nupay), ...(localFree > 0 ? [`🛵 ENTREGA PRÓPRIA GRÁTIS EM POUSO ALEGRE E REGIÃO ACIMA DE R$${localFree.toLocaleString('pt-BR', { minimumFractionDigits: 2 })} 🛵`] : [])];
  const links = nav.map((x) => ({ label: x.label, href: x.href }));
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-white text-black">
        <PayProvider value={pay}>
        <CartProvider>
          <Header nav={nav} adbar={adbar} />
          <main>{children}</main>
          <Footer links={links} welcome={welcome?.banner} nupay={pay.nupayOn} />
          <CartDrawer freeMin={freeMin} />
          <WhatsAppButton />
          <CookieNotice />
        </CartProvider>
        </PayProvider>
        {process.env.GTM_ID && (
          <script dangerouslySetInnerHTML={{ __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${process.env.GTM_ID}');` }} />
        )}
      </body>
    </html>
  );
}
