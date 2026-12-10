import CheckoutForm from '@/components/CheckoutForm';
import { pixGateway } from '@/lib/pay';
import { currentCustomer } from '@/lib/customer';
import Link from 'next/link';
export const metadata = { title: 'Finalizar compra', robots: { index: false } };
export const dynamic = 'force-dynamic';
export default async function Checkout() {
  const pixManual = (await pixGateway()) === 'nubank';
  const c = await currentCustomer().catch(() => null);
  const me = c ? { name: c.name, email: c.email, phone: c.phone, cpf: c.cpf ?? '', cep: c.cep ?? '', street: c.street ?? '', number: c.number ?? '', complement: c.complement ?? '', district: c.district ?? '', city: c.city ?? '', state: c.state ?? '' } : null;
  return (
    <div className="container-rs py-8">
      <h1 className="mb-2 text-[24px] font-semibold tracking-[.06em] md:text-[30px]">Finalizar compra</h1>
      <p className="mb-6 text-[13px] text-neutral-600">{me ? <>Comprando como <b>{me.name}</b> · <Link href="/conta/" className="underline">minha conta</Link></> : <>Já tem conta? <Link href="/conta/?aba=entrar&next=/checkout/" className="underline">Entre</Link> para preencher seus dados automaticamente.</>}</p>
      <CheckoutForm pixManual={pixManual} me={me} />
    </div>
  );
}
