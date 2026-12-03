// Mercado Pago via REST: Pix direto (QR na própria loja) e cartão pelo Checkout Pro (ambiente do MP, sem dados de cartão no nosso servidor).
import type { Payer, PixCharge, PixStatus } from './types';
const API = process.env.MP_API_URL ?? 'https://api.mercadopago.com';
export const mpEnabled = () => !!process.env.MP_ACCESS_TOKEN;
const headers = (idem?: string) => ({
  Authorization: `Bearer ${process.env.MP_ACCESS_TOKEN}`,
  'Content-Type': 'application/json',
  ...(idem ? { 'X-Idempotency-Key': idem } : {}),
});
const split = (name: string) => { const [f, ...r] = name.trim().split(/\s+/); return { first_name: f, last_name: r.join(' ') || f }; };

export async function mpPix(code: string, amount: number, payer: Payer, siteUrl: string, minutes = 60): Promise<PixCharge> {
  const exp = new Date(Date.now() + minutes * 60_000);
  const r = await fetch(`${API}/v1/payments`, {
    method: 'POST', headers: headers(`pix-${code}`),
    body: JSON.stringify({
      transaction_amount: amount, description: `Pedido ${code} - Reis Store`, payment_method_id: 'pix',
      external_reference: code, notification_url: `${siteUrl}/api/webhooks/mercadopago/`,
      date_of_expiration: exp.toISOString().replace('Z', '-00:00'),
      payer: { email: payer.email, ...split(payer.name), identification: { type: 'CPF', number: payer.cpf.replace(/\D/g, '') } },
    }),
  });
  if (!r.ok) throw new Error(`Mercado Pago: ${r.status} ${await r.text()}`);
  const d = await r.json();
  const t = d.point_of_interaction?.transaction_data ?? {};
  return { gateway: 'mercadopago', txid: String(d.id), code: t.qr_code, qr: t.qr_code_base64 ? `data:image/png;base64,${t.qr_code_base64}` : undefined, expiresAt: exp };
}

export async function mpCardCheckout(code: string, amount: number, itemsCount: number, payer: Payer, siteUrl: string, maxInstallments: number) {
  const r = await fetch(`${API}/checkout/preferences`, {
    method: 'POST', headers: headers(),
    body: JSON.stringify({
      external_reference: code,
      // um item com o total exato (inclui frete e cupom), para o valor cobrado bater centavo a centavo
      items: [{ id: code, title: `Pedido ${code} - Reis Store (${itemsCount} ${itemsCount > 1 ? 'itens' : 'item'})`, quantity: 1, unit_price: amount, currency_id: 'BRL' }],
      payer: { ...split(payer.name), name: split(payer.name).first_name, surname: split(payer.name).last_name, email: payer.email, identification: { type: 'CPF', number: payer.cpf.replace(/\D/g, '') } },
      payment_methods: { excluded_payment_types: [{ id: 'bank_transfer' }, { id: 'ticket' }, { id: 'atm' }], installments: maxInstallments },
      back_urls: { success: `${siteUrl}/pedido/${code}/`, pending: `${siteUrl}/pedido/${code}/`, failure: `${siteUrl}/pedido/${code}/` },
      auto_return: 'approved',
      notification_url: `${siteUrl}/api/webhooks/mercadopago/`,
      statement_descriptor: 'REIS STORE',
    }),
  });
  if (!r.ok) throw new Error(`Mercado Pago: ${r.status} ${await r.text()}`);
  return (await r.json()) as { id: string; init_point: string };
}

export async function mpGetPayment(id: string) {
  const r = await fetch(`${API}/v1/payments/${id}`, { headers: headers(), cache: 'no-store' });
  if (!r.ok) throw new Error(`Mercado Pago: ${r.status}`);
  return (await r.json()) as { id: number; status: string; external_reference: string; transaction_amount: number; payment_type_id: string };
}

export async function mpPixStatus(txid: string): Promise<PixStatus> {
  const p = await mpGetPayment(txid);
  return p.status === 'approved' ? 'pago' : ['cancelled', 'rejected', 'expired'].includes(p.status) ? 'cancelado' : 'pendente';
}
