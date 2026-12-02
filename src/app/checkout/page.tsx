import CheckoutForm from '@/components/CheckoutForm';
import { PIX_DESCONTO } from '@/lib/money';
export const metadata = { title: 'Finalizar compra', robots: { index: false } };
export default function Checkout() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-extrabold uppercase tracking-wide">Finalizar compra</h1>
      <CheckoutForm pixPct={PIX_DESCONTO} />
    </div>
  );
}
