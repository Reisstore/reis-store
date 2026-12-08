// InfinitePay — Checkout Integrado (link de checkout). Só precisa da InfiniteTag (handle), sem chave de API.
// Docs: https://www.infinitepay.io/checkout-documentacao
// O webhook não tem assinatura: toda notificação é confirmada consultando /payment_check.
const API = process.env.INFINITEPAY_API_URL ?? 'https://api.checkout.infinitepay.io';
const cents = (v: number) => Math.round(v * 100);

export async function ipCreateLink(opts: {
  handle: string; code: string; amount: number; description: string; siteUrl: string;
  customer: { name: string; email: string; phone: string };
}) {
  const r = await fetch(`${API}/links`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      handle: opts.handle.replace(/^\$/, ''),
      order_nsu: opts.code,
      // um item com o total exato (frete, cupom e desconto já aplicados)
      items: [{ description: opts.description.slice(0, 120), price: cents(opts.amount), quantity: 1 }],
      redirect_url: `${opts.siteUrl}/pedido/${opts.code}/`,
      webhook_url: `${opts.siteUrl}/api/webhooks/infinitepay/`,
      customer: { name: opts.customer.name, email: opts.customer.email, phone_number: '+55' + opts.customer.phone.replace(/\D/g, '') },
    }),
    cache: 'no-store',
  });
  const text = await r.text();
  if (!r.ok) throw new Error(`InfinitePay: ${r.status} ${text.slice(0, 300)}`);
  const d = JSON.parse(text);
  const url = d.url ?? d.link ?? d.checkout_url ?? d.data?.url;
  if (!url) throw new Error(`InfinitePay: resposta sem link (${text.slice(0, 200)})`);
  return { url: String(url), slug: d.slug ?? d.invoice_slug ?? null };
}

export async function ipPaymentCheck(handle: string, p: { order_nsu: string; transaction_nsu?: string | null; slug?: string | null }) {
  const r = await fetch(`${API}/payment_check`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ handle: handle.replace(/^\$/, ''), order_nsu: p.order_nsu, transaction_nsu: p.transaction_nsu ?? undefined, slug: p.slug ?? undefined }),
    cache: 'no-store',
  });
  if (!r.ok) throw new Error(`InfinitePay payment_check: ${r.status}`);
  return (await r.json()) as { success: boolean; paid: boolean; amount: number; paid_amount: number; installments?: number; capture_method?: string };
}
