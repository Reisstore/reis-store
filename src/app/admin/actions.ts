'use server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { db } from '@/lib/db';
import { isAdmin, checkPassword, hasPassword, setPassword, startSession, endSession } from '@/lib/auth';
import { saveSettings, DEFAULTS } from '@/lib/settings';
import { sicoobRegisterWebhook } from '@/lib/pay/sicoob';
import { SITE } from '@/lib/config';
import { markPaid } from '@/lib/pay';

async function guard() {
  if (!(await isAdmin())) throw new Error('não autorizado');
}

export async function login(fd: FormData) {
  if (await checkPassword(String(fd.get('password') ?? ''))) {
    await startSession();
    redirect('/admin/');
  }
  redirect('/admin/login/?erro=1');
}

/** Primeiro acesso: cria a senha do painel (só funciona enquanto não existe nenhuma senha). */
export async function setupPassword(fd: FormData) {
  if (await hasPassword()) redirect('/admin/login/');
  const pw = String(fd.get('password') ?? '');
  if (pw.length < 8) redirect('/admin/login/?erro=curta');
  if (pw !== String(fd.get('confirm') ?? '')) redirect('/admin/login/?erro=diferente');
  await setPassword(pw);
  await startSession();
  redirect('/admin/');
}

export async function changePassword(fd: FormData) {
  await guard();
  if (process.env.ADMIN_PASSWORD) redirect('/admin/configuracoes/?erro=' + encodeURIComponent('A senha está definida no Netlify (ADMIN_PASSWORD). Troque por lá.'));
  if (!(await checkPassword(String(fd.get('current') ?? '')))) redirect('/admin/configuracoes/?erro=' + encodeURIComponent('Senha atual incorreta'));
  const pw = String(fd.get('password') ?? '');
  if (pw.length < 8 || pw !== String(fd.get('confirm') ?? '')) redirect('/admin/configuracoes/?erro=' + encodeURIComponent('Nova senha: mínimo 8 caracteres e igual nos dois campos'));
  await setPassword(pw);
  await startSession();
  redirect('/admin/configuracoes/?ok=senha');
}

export async function logout() { endSession(); redirect('/admin/login/'); }

export async function updateOrder(fd: FormData) {
  await guard();
  const id = Number(fd.get('id'));
  const status = String(fd.get('status'));
  const cur = await db.order.findUnique({ where: { id }, select: { status: true } });
  if (cur?.status === 'pendente' && status === 'pago') await markPaid(id); // baixa estoque e conta o cupom
  await db.order.update({ where: { id }, data: { status, tracking: String(fd.get('tracking') || '') || null, notes: String(fd.get('notes') || '') || null } });
  revalidatePath('/admin');
}

const money = (v: FormDataEntryValue | null) => { const s = String(v ?? '').replace(/\./g, '').replace(',', '.').trim(); return s ? Number(s) : null; };

export async function updateProduct(fd: FormData) {
  await guard();
  const id = Number(fd.get('id'));
  const price = money(fd.get('price'));
  if (!price || price <= 0) throw new Error('Preço inválido');
  await db.product.update({
    where: { id },
    data: { price, promoPrice: money(fd.get('promoPrice')), cost: money(fd.get('cost')), published: fd.get('published') === 'on', featured: fd.get('featured') === 'on', name: String(fd.get('name')),
      fulfillment: fd.get('fulfillment') === 'drop' ? 'drop' : 'proprio', supplier: String(fd.get('supplier') || '') || null,
      weightKg: money(fd.get('weightKg')) },
  });
  for (const [k, v] of fd.entries()) {
    if (!k.startsWith('stock_')) continue;
    const vid = Number(k.slice(6));
    const s = String(v).trim();
    await db.variant.update({ where: { id: vid }, data: { stock: s === '' ? null : Math.max(0, parseInt(s, 10) || 0) } });
  }
  const newSize = String(fd.get('newSize') ?? '').trim();
  if (newSize) {
    const n = await db.variant.count({ where: { productId: id } });
    const st = String(fd.get('newStock') ?? '').trim();
    await db.variant.create({ data: { productId: id, size: newSize, stock: st === '' ? null : parseInt(st, 10) || 0, position: n } });
  }
  revalidatePath('/', 'layout');
  redirect(`/admin/produtos/${id}/?ok=1`);
}

export async function saveConfig(fd: FormData) {
  await guard();
  const vals: Record<string, string> = {};
  for (const k of Object.keys(DEFAULTS)) { const v = fd.get(k); if (v !== null) vals[k] = String(v).trim(); }
  await saveSettings(vals as any);
  revalidatePath('/', 'layout');
  redirect('/admin/configuracoes/?ok=1');
}

export async function registerSicoobWebhook() {
  await guard();
  try { await sicoobRegisterWebhook(`${SITE.url}/api/webhooks/sicoob`); } catch (e: any) { redirect(`/admin/configuracoes/?erro=${encodeURIComponent(e.message.slice(0, 150))}`); }
  redirect('/admin/configuracoes/?ok=webhook');
}

export async function saveCoupon(fd: FormData) {
  await guard();
  const code = String(fd.get('code') ?? '').trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '');
  const value = money(fd.get('value'));
  if (!code || !value) throw new Error('Código e valor são obrigatórios');
  const exp = String(fd.get('expiresAt') ?? '');
  const data = {
    type: fd.get('type') === 'fixed' ? 'fixed' : 'percent', value, minSubtotal: money(fd.get('minSubtotal')) ?? 0,
    maxUses: fd.get('maxUses') ? parseInt(String(fd.get('maxUses')), 10) : null, active: fd.get('active') === 'on',
    expiresAt: exp ? new Date(exp + 'T23:59:59-03:00') : null,
  };
  await db.coupon.upsert({ where: { code }, update: data, create: { code, ...data } });
  revalidatePath('/admin/cupons');
}
