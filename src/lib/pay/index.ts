import QRCode from 'qrcode';
import { db } from '../db';
import { mpEnabled, mpPix, mpPixStatus, mpCardCheckout } from './mercadopago';
import { sicoobEnabled, sicoobPix, sicoobPixStatus } from './sicoob';
import type { Payer, PixCharge } from './types';

/** Quem gera o Pix: PIX_GATEWAY=sicoob|mercadopago (padrão: sicoob se configurado, senão Mercado Pago). */
export function pixGateway(): 'sicoob' | 'mercadopago' | null {
  const want = process.env.PIX_GATEWAY;
  if (want === 'sicoob' && sicoobEnabled()) return 'sicoob';
  if (want === 'mercadopago' && mpEnabled()) return 'mercadopago';
  if (sicoobEnabled()) return 'sicoob';
  if (mpEnabled()) return 'mercadopago';
  return null;
}
export const cardEnabled = () => mpEnabled();

export async function createPix(code: string, amount: number, payer: Payer, siteUrl: string): Promise<PixCharge> {
  const g = pixGateway();
  if (!g) throw new Error('Nenhum gateway Pix configurado');
  const c = g === 'sicoob' ? await sicoobPix(code, amount, payer) : await mpPix(code, amount, payer, siteUrl);
  if (!c.qr && c.code) c.qr = await QRCode.toDataURL(c.code, { margin: 1, width: 320 });
  return c;
}

export { mpCardCheckout };

/** Confere no banco se o Pix foi pago (usado pela página do pedido e pelos webhooks). */
export async function refreshPix(orderId: number) {
  const o = await db.order.findUnique({ where: { id: orderId }, include: { items: true } });
  if (!o || o.status !== 'pendente' || !o.pixTxid) return o?.status;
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
