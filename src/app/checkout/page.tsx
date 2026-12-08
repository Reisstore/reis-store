import CheckoutForm from '@/components/CheckoutForm';
import { pixGateway } from '@/lib/pay';
export const metadata = { title: 'Finalizar compra', robots: { index: false } };
export const dynamic = 'force-dynamic';
export default async function Checkout() {
  const pixManual = (await pixGateway()) === 'nubank';
  return (
    <div className="container-rs py-8">
      <h1 className="mb-6 text-[24px] font-semibold tracking-[.06em] md:text-[30px]">Finalizar compra</h1>
      <CheckoutForm pixManual={pixManual} />
    </div>
  );
}
