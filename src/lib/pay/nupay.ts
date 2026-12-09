// NuPay (Nubank) — o cliente paga pelo app do Nubank (saldo ou crédito, à vista ou parcelado).
// Docs: https://docs.nupaybusiness.com.br/checkout/docs/openapi/index.html
// Credenciais: coladas no painel (Configurações → Pagamentos → NuPay) ou no Netlify (NUPAY_MERCHANT_KEY / NUPAY_MERCHANT_TOKEN).
// O callback não é confiável sozinho (assinatura descontinuada): toda notificação é confirmada consultando o status.
import { getSettings } from '../settings';

async function creds() {
  const s = await getSettings();
  const key = process.env.NUPAY_MERCHANT_KEY || s.nupay_key || '';
  const token = process.env.NUPAY_MERCHANT_TOKEN || s.nupay_token || '';
  const sandbox = process.env.NUPAY_SANDBOX === '1' || s.nupay_sandbox === '1';
  const api = process.env.NUPAY_API_URL ?? (sandbox ? 'https://sandbox-api.spinpay.com.br' : 'https://api.spinpay.com.br');
  return { key, token, sandbox, api, on: s.nupay_ativo === '1' };
}
export const nupayConnected = async () => { const c = await creds(); return !!(c.key && c.token); };
/** NuPay só aparece e só aceita pagamento novo com chaves salvas E a opção "Mostrar NuPay no site" ligada. */
export const nupayEnabled = async () => { const c = await creds(); return !!(c.key && c.token) && c.on; };
export const nupaySandbox = async () => (await creds()).sandbox;
const headers = async () => { const c = await creds(); return { 'Content-Type': 'application/json', 'X-Merchant-Key': c.key, 'X-Merchant-Token': c.token }; };
const r2 = (v: number) => Math.round(v * 100) / 100;

export async function nupayCreate(o: {
  code: string; retry: boolean; total: number; shipping: number; shippingCompany: string; siteUrl: string;
  payer: { name: string; email: string; cpf: string; phone: string };
  address: { cep: string; street: string; number: string; complement?: string | null; district: string; city: string; state: string };
}) {
  const [firstName, ...rest] = o.payer.name.trim().split(/\s+/);
  const address = { country: 'BRA', street: o.address.street, number: o.address.number, complement: o.address.complement || undefined, postalCode: o.address.cep.replace(/\D/g, ''), city: o.address.city, state: o.address.state, neighborhood: o.address.district };
  const body = {
    // nova tentativa do mesmo pedido precisa de referência nova (a NuPay exige referência única)
    merchantOrderReference: o.retry ? `${o.code}-${Date.now().toString(36).toUpperCase()}` : o.code,
    referenceId: `${o.code}-${Date.now().toString(36)}`,
    amount: { value: r2(o.total), currency: 'BRL' },
    shopper: {
      reference: o.payer.email.toLowerCase(), firstName, lastName: rest.join(' ') || firstName,
      document: o.payer.cpf.replace(/\D/g, ''), documentType: 'CPF', email: o.payer.email,
      phone: { country: '55', number: o.payer.phone.replace(/\D/g, '') }, locale: 'pt-BR',
    },
    // um item com o valor dos produtos já com cupom e desconto aplicados + frete = total exato
    items: [{ id: o.code, description: `Pedido ${o.code} - Reis Store`, value: r2(o.total - o.shipping), quantity: 1 }],
    shipping: { value: r2(o.shipping), company: o.shippingCompany.slice(0, 60) || 'Correios', address },
    billingAddress: address,
    paymentMethod: { type: 'nupay' },
    paymentFlow: { returnUrl: `${o.siteUrl}/pedido/${o.code}/`, cancelUrl: `${o.siteUrl}/pedido/${o.code}/?nupay=cancelado` },
    callbackUrl: `${o.siteUrl}/api/webhooks/nupay/`,
    orderUrl: `${o.siteUrl}/pedido/${o.code}/`,
    merchantName: 'Reis Store', storeName: 'Reis Store',
    delayToAutoCancel: 60,
  };
  const r = await fetch(`${(await creds()).api}/v1/checkouts/payments`, { method: 'POST', headers: await headers(), body: JSON.stringify(body), cache: 'no-store' });
  const text = await r.text();
  if (!r.ok) throw new Error(`NuPay: ${r.status} ${text.slice(0, 300)}`);
  const d = JSON.parse(text);
  if (!d.paymentUrl || !d.pspReferenceId) throw new Error(`NuPay: resposta sem link (${text.slice(0, 200)})`);
  return { url: String(d.paymentUrl), ref: String(d.pspReferenceId) };
}

/** pago | pendente | cancelado — e o valor pago, quando a NuPay informa. */
export async function nupayStatus(psp: string): Promise<{ status: 'pago' | 'pendente' | 'cancelado'; amount: number | null; detail: string }> {
  const r = await fetch(`${(await creds()).api}/v1/checkouts/payments/${encodeURIComponent(psp)}/status`, { headers: await headers(), cache: 'no-store' });
  const text = await r.text();
  if (!r.ok) throw new Error(`NuPay status: ${r.status} ${text.slice(0, 200)}`);
  const d = JSON.parse(text);
  const st = String(d.status ?? '').toUpperCase();
  const amt = typeof d.amount === 'number' ? d.amount : d.amount?.value != null ? Number(d.amount.value) : null;
  const detail = [d.paymentType, d.installmentNumber ? `${d.installmentNumber}x` : ''].filter(Boolean).join(' ');
  if (st === 'COMPLETED' || st === 'AUTHORIZED') return { status: 'pago', amount: amt, detail };
  if (st === 'CANCELLED' || st === 'ERROR' || st === 'DENIED') return { status: 'cancelado', amount: amt, detail };
  return { status: 'pendente', amount: amt, detail };
}
