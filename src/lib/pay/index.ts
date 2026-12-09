import QRCode from 'qrcode';
import { db } from '../db';
import { getSettings } from '../settings';
import { mpEnabled, mpPix, mpPixStatus, mpCardCheckout } from './mercadopago';
import { sicoobEnabled, sicoobPix, sicoobPixStatus } from './sicoob';
import { ipCreateLink, ipPaymentCheck } from './infinitepay';
import { buildPixCode, type KeyType } from './pixstatic';
import { nupayEnabled, nupayConnected, nupayCreate, nupayStatus } from './nupay';
export { nupayEnabled };
import type { Payer, PixCharge } from './types';

export type PixGw = 'sicoob' | 'mercadopago' | 'infinitepay' | 'nubank';
export type CardGw = 'mercadopago' | 'infinitepay';

const ipHandle = async () => ((await getSettings()).infinitepay_handle || process.env.INFINITEPAY_HANDLE || '').trim().replace(/^\$/, '');

/** Quais gateways estão prontos para uso (tem credencial/handle configurado). */
export async function availableGateways() {
  const h = await ipHandle();
  const s = await getSettings();
  return { sicoob: sicoobEnabled(), mercadopago: mpEnabled(), infinitepay: !!h, nubank: !!(s.nubank_chave && s.nubank_nome && s.nubank_cidade) };
}

/** Gateway do Pix escolhido no painel (Frete e pagamento). "auto" = Nubank (taxa zero) > Sicoob > Mercado Pago > InfinitePay. */
export async function pixGateway(): Promise<PixGw | null> {
  const s = await getSettings();
  const ok = await availableGateways();
  const want = (s.gateway_pix || process.env.PIX_GATEWAY || 'auto') as PixGw | 'auto';
  if (want !== 'auto' && ok[want]) return want;
  return ok.nubank ? 'nubank' : ok.sicoob ? 'sicoob' : ok.mercadopago ? 'mercadopago' : ok.infinitepay ? 'infinitepay' : null;
}
/** Gateway do cartão. "auto" = Mercado Pago > InfinitePay. */
export async function cardGateway(): Promise<CardGw | null> {
  const s = await getSettings();
  const ok = await availableGateways();
  const want = (s.gateway_cartao || 'auto') as CardGw | 'auto';
  if (want !== 'auto' && ok[want]) return want;
  return ok.mercadopago ? 'mercadopago' : ok.infinitepay ? 'infinitepay' : null;
}

/** Pix com QR na própria loja (Nubank direto, Sicoob ou Mercado Pago). */
export async function createPix(gw: 'sicoob' | 'mercadopago' | 'nubank', code: string, amount: number, payer: Payer, siteUrl: string): Promise<PixCharge> {
  let c: PixCharge;
  if (gw === 'nubank') {
    const s = await getSettings();
    c = { gateway: 'nubank', txid: code, expiresAt: new Date(Date.now() + 48 * 3600_000),
      code: buildPixCode({ key: s.nubank_chave, keyType: s.nubank_tipo as KeyType, name: s.nubank_nome, city: s.nubank_cidade, amount, txid: code }) };
  } else c = gw === 'sicoob' ? await sicoobPix(code, amount, payer) : await mpPix(code, amount, payer, siteUrl);
  if (!c.qr && c.code) c.qr = await QRCode.toDataURL(c.code, { margin: 1, width: 320 });
  return c;
}

/** Checkout externo (cartão no MP/InfinitePay ou Pix na InfinitePay): devolve a URL para redirecionar o cliente. */
export async function createRedirectCheckout(gw: CardGw, code: string, amount: number, itemsCount: number, payer: Payer, siteUrl: string) {
  if (gw === 'infinitepay') {
    const link = await ipCreateLink({
      handle: await ipHandle(), code, amount, siteUrl,
      description: `Pedido ${code} - Reis Store (${itemsCount} ${itemsCount > 1 ? 'itens' : 'item'})`,
      customer: { name: payer.name, email: payer.email, phone: payer.phone },
    });
    return { url: link.url, ref: link.slug };
  }
  const pref = await mpCardCheckout(code, amount, itemsCount, payer, siteUrl, Number(process.env.MAX_PARCELAS ?? 12));
  return { url: pref.init_point, ref: pref.id };
}

/** Confere na InfinitePay se o pedido foi pago (webhook, retorno do checkout e página do pedido). */
export async function refreshInfinitePay(orderId: number, hint?: { transaction_nsu?: string | null; slug?: string | null }) {
  const o = await db.order.findUnique({ where: { id: orderId } });
  if (!o || o.status !== 'pendente' || o.gateway !== 'infinitepay') return o?.status;
  const handle = await ipHandle();
  if (!handle) return o.status;
  const r = await ipPaymentCheck(handle, { order_nsu: o.code, transaction_nsu: hint?.transaction_nsu ?? o.mpPaymentId, slug: hint?.slug ?? o.mpPreference });
  if (!r.paid) return o.status;
  const paid = Number(r.paid_amount ?? r.amount) / 100;
  const notes: string[] = [];
  if (paid + 0.01 < Number(o.total)) {
    await db.order.update({ where: { id: o.id }, data: { notes: `ATENÇÃO: InfinitePay pago R$ ${paid.toFixed(2)} menor que o total`, mpPaymentId: hint?.transaction_nsu ?? o.mpPaymentId } });
    return o.status;
  }
  if (o.payMethod === 'pix' && r.capture_method && r.capture_method !== 'pix') notes.push(`Cliente escolheu Pix (com desconto) mas pagou no ${r.capture_method}${r.installments ? ` em ${r.installments}x` : ''}`);
  if (hint?.transaction_nsu) await db.order.update({ where: { id: o.id }, data: { mpPaymentId: hint.transaction_nsu } });
  await markPaid(o.id);
  if (notes.length) await db.order.update({ where: { id: o.id }, data: { notes: notes.join(' | ') } });
  return 'pago';
}

/** Cria (ou recria, se o cliente desistiu no app) o pagamento NuPay do pedido e devolve o link do app do Nubank. */
export async function startNupay(orderId: number, siteUrl: string) {
  const o = await db.order.findUniqueOrThrow({ where: { id: orderId } });
  const r = await nupayCreate({
    code: o.code, retry: !!o.mpPreference, total: Number(o.total), shipping: Number(o.shipping), shippingCompany: o.shippingService ?? '', siteUrl,
    payer: { name: o.name, email: o.email, cpf: o.cpf, phone: o.phone },
    address: { cep: o.cep, street: o.street, number: o.number, complement: o.complement, district: o.district, city: o.city, state: o.state },
  });
  await db.order.update({ where: { id: o.id }, data: { gateway: 'nupay', mpPreference: r.ref } });
  return r.url;
}

/** Confere na NuPay se o pedido foi pago (callback, volta do app e página do pedido). */
export async function refreshNupay(orderId: number) {
  const o = await db.order.findUnique({ where: { id: orderId } });
  if (!o || o.status !== 'pendente' || o.gateway !== 'nupay' || !o.mpPreference || !(await nupayConnected())) return o?.status;
  const st = await nupayStatus(o.mpPreference);
  if (st.status !== 'pago') return o.status; // cancelado na NuPay: o cliente pode tentar de novo pela página do pedido
  if (st.amount != null && st.amount + 0.01 < Number(o.total)) {
    await db.order.update({ where: { id: o.id }, data: { notes: `ATENÇÃO: NuPay pago R$ ${st.amount.toFixed(2)} menor que o total` } });
    return o.status;
  }
  await markPaid(o.id, o.mpPreference);
  if (st.detail) await db.order.update({ where: { id: o.id }, data: { notes: [o.notes, `NuPay: ${st.detail}`].filter(Boolean).join(' | ') } });
  return 'pago';
}

/** Confere se o Pix com QR (Sicoob/MP) foi pago. */
export async function refreshPix(orderId: number) {
  const o = await db.order.findUnique({ where: { id: orderId } });
  if (!o || o.status !== 'pendente') return o?.status;
  if (o.gateway === 'infinitepay') return refreshInfinitePay(o.id);
  if (o.gateway === 'nupay') return refreshNupay(o.id);
  if (o.gateway === 'nubank') return o.status; // Pix direto: confirmação manual no painel
  if (!o.pixTxid) return o.status;
  const st = o.gateway === 'sicoob' ? await sicoobPixStatus(o.pixTxid, Number(o.total)) : await mpPixStatus(o.pixTxid);
  if (st === 'pago') await markPaid(o.id);
  else if (st === 'cancelado') await db.order.update({ where: { id: o.id }, data: { status: 'cancelado' } });
  return st;
}

/** Marca como pago e baixa estoque — idempotente (só age se ainda estiver pendente). */
export async function markPaid(orderId: number, paymentId?: string) {
  await db.$transaction(async (tx) => {
    const res = await tx.order.updateMany({ where: { id: orderId, status: 'pendente' }, data: { status: 'pago', paidAt: new Date(), ...(paymentId ? { mpPaymentId: paymentId } : {}) } });
    if (!res.count) return;
    const o = await tx.order.findUniqueOrThrow({ where: { id: orderId }, include: { items: true } });
    for (const i of o.items) if (i.variantId) await tx.variant.updateMany({ where: { id: i.variantId, stock: { not: null } }, data: { stock: { decrement: i.qty } } });
    if (o.couponCode) await tx.coupon.updateMany({ where: { code: o.couponCode }, data: { uses: { increment: 1 } } });
  });
}
