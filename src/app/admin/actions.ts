'use server';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { db } from '@/lib/db';
import { adminToken } from '@/lib/auth';

async function guard() {
  const t = await adminToken();
  if (!t || cookies().get('rs_admin')?.value !== t) throw new Error('não autorizado');
}

export async function login(fd: FormData) {
  const t = await adminToken();
  if (t && fd.get('password') === process.env.ADMIN_PASSWORD) {
    cookies().set('rs_admin', t, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 * 30 });
    redirect('/admin/');
  }
  redirect('/admin/login/?erro=1');
}
export async function logout() { cookies().delete('rs_admin'); redirect('/admin/login/'); }

export async function updateOrder(fd: FormData) {
  await guard();
  const id = Number(fd.get('id'));
  await db.order.update({ where: { id }, data: { status: String(fd.get('status')), tracking: String(fd.get('tracking') || '') || null, notes: String(fd.get('notes') || '') || null } });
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
    data: { price, promoPrice: money(fd.get('promoPrice')), cost: money(fd.get('cost')), published: fd.get('published') === 'on', featured: fd.get('featured') === 'on', name: String(fd.get('name')) },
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
