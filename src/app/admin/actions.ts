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

const slugify = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80);

async function uploadFiles(fd: FormData, base: string) {
  const { putImage } = await import('@/lib/blob');
  const out: string[] = [];
  const files = fd.getAll('upload').filter((f): f is File => f instanceof File && f.size > 0);
  if (files.reduce((a, f) => a + f.size, 0) > 5.5 * 1024 * 1024) throw new Error('As fotos somam mais de 5 MB. Envie menos fotos por vez (ou fotos menores).');
  for (const f of files) {
    const ext = (f.type.split('/')[1] || 'jpg').replace('jpeg', 'jpg').replace(/[^a-z]/g, '');
    if (!['jpg', 'png', 'webp', 'gif', 'avif'].includes(ext)) continue;
    const key = `${base}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}.${ext}`;
    await putImage(key, await f.arrayBuffer(), f.type || 'image/jpeg');
    out.push(`/api/img/${key}`);
  }
  return out;
}

/** Cria (sem id) ou salva (com id) um produto completo: dados, fotos, categorias e tamanhos. */
export async function updateProduct(fd: FormData) {
  await guard();
  const idRaw = String(fd.get('id') ?? '');
  const name = String(fd.get('name') ?? '').trim();
  const price = money(fd.get('price'));
  const back = idRaw ? `/admin/produtos/${idRaw}/` : '/admin/produtos/novo/';
  if (!name) redirect(`${back}?erro=${encodeURIComponent('Informe o nome do produto')}`);
  if (!price || price <= 0) redirect(`${back}?erro=${encodeURIComponent('Preço inválido')}`);
  const promo = money(fd.get('promoPrice'));
  if (promo != null && promo >= price) redirect(`${back}?erro=${encodeURIComponent('O preço promocional precisa ser menor que o preço')}`);
  const str = (k: string) => String(fd.get(k) ?? '').trim() || null;
  const data = {
    name, price, promoPrice: promo, cost: money(fd.get('cost')),
    published: fd.get('published') === 'on', featured: fd.get('featured') === 'on',
    descriptionHtml: String(fd.get('descriptionHtml') ?? ''),
    seoTitle: str('seoTitle'), seoDescription: str('seoDescription'), sku: str('sku'),
    fulfillment: fd.get('fulfillment') === 'drop' ? 'drop' : 'proprio', supplier: str('supplier'),
    weightKg: money(fd.get('weightKg')),
  };
  let id = Number(idRaw);
  let handle: string;
  if (!idRaw) {
    handle = slugify(String(fd.get('handle') || name)) || `produto-${Date.now()}`;
    if (await db.product.findUnique({ where: { handle } })) handle = `${handle}-${Date.now().toString(36).slice(-4)}`;
    id = (await db.product.create({ data: { ...data, handle, images: [] } })).id;
  } else {
    handle = (await db.product.findUniqueOrThrow({ where: { id }, select: { handle: true } })).handle;
  }
  // Fotos: ordem atual (menos as marcadas para remover) + novas enviadas
  const removed = new Set(fd.getAll('removeImage').map(String));
  const kept = fd.getAll('images').map(String).filter((u) => u && !removed.has(u));
  const first = String(fd.get('coverImage') ?? '');
  if (first && kept.includes(first)) kept.splice(kept.indexOf(first), 1), kept.unshift(first);
  let uploaded: string[] = [];
  try { uploaded = await uploadFiles(fd, handle); } catch (e: any) { redirect(`/admin/produtos/${id}/?erro=${encodeURIComponent(e.message)}`); }
  await db.product.update({ where: { id }, data: { ...data, images: [...kept, ...uploaded] } });
  // Categorias
  if (fd.get('catsSent')) {
    const cats = fd.getAll('cat').map(Number).filter(Boolean);
    await db.productCategory.deleteMany({ where: { productId: id, categoryId: { notIn: cats } } });
    for (const c of cats) await db.productCategory.upsert({ where: { productId_categoryId: { productId: id, categoryId: c } }, update: {}, create: { productId: id, categoryId: c } });
  }
  // Tamanhos e estoque
  for (const [k, v] of fd.entries()) {
    if (!k.startsWith('stock_')) continue;
    const vid = Number(k.slice(6));
    const st = String(v).trim();
    await db.variant.update({ where: { id: vid }, data: { stock: st === '' ? null : Math.max(0, parseInt(st, 10) || 0), sku: String(fd.get(`vsku_${vid}`) ?? '').trim() || null } });
  }
  const sizes = String(fd.get('newSizes') ?? '').split(/[,;\n]/).map((x) => x.trim()).filter(Boolean);
  if (sizes.length) {
    const existing = new Set((await db.variant.findMany({ where: { productId: id }, select: { size: true } })).map((v) => v.size));
    let n = existing.size;
    const st = String(fd.get('newStock') ?? '').trim();
    for (const size of sizes) if (!existing.has(size)) await db.variant.create({ data: { productId: id, size, stock: st === '' ? null : parseInt(st, 10) || 0, position: n++ } });
  }
  revalidatePath('/', 'layout');
  redirect(`/admin/produtos/${id}/?ok=1`);
}

export async function toggleProduct(fd: FormData) {
  await guard();
  const id = Number(fd.get('id'));
  const p = await db.product.findUnique({ where: { id }, select: { published: true } });
  if (p) await db.product.update({ where: { id }, data: { published: !p.published } });
  revalidatePath('/', 'layout');
}

export async function saveCategory(fd: FormData) {
  await guard();
  const id = Number(fd.get('id') ?? 0);
  const name = String(fd.get('name') ?? '').trim();
  if (!name) redirect('/admin/categorias/?erro=' + encodeURIComponent('Informe o nome'));
  const data = { name, description: String(fd.get('description') ?? '').trim() || null, visible: fd.get('visible') === 'on', position: parseInt(String(fd.get('position') ?? '0'), 10) || 0 };
  if (id) await db.category.update({ where: { id }, data });
  else {
    const parentId = Number(fd.get('parentId') ?? 0) || null;
    const parent = parentId ? await db.category.findUnique({ where: { id: parentId } }) : null;
    let path = (parent ? parent.path + '/' : '') + slugify(name);
    if (await db.category.findUnique({ where: { path } })) path += '-' + Date.now().toString(36).slice(-4);
    await db.category.create({ data: { ...data, path, parentId } });
  }
  revalidatePath('/', 'layout');
  redirect('/admin/categorias/?ok=1');
}

export async function saveConfig(fd: FormData) {
  await guard();
  const vals: Record<string, string> = {};
  for (const k of Object.keys(DEFAULTS)) { const v = fd.get(k); if (v !== null) vals[k] = String(v).trim(); }
  // token secreto: campo vazio = manter o atual; marcar "remover" apaga
  for (const k of ['superfrete_token', 'nupay_key', 'nupay_token']) if (!vals[k]) delete vals[k];
  if (fd.get('nupay_remove') === 'on') { vals.nupay_key = ''; vals.nupay_token = ''; }
  vals.nupay_sandbox = fd.get('nupay_sandbox') === 'on' ? '1' : '';
  vals.nupay_ativo = fd.get('nupay_ativo') === 'on' ? '1' : '';
  vals.entrega_local_ativa = fd.get('entrega_local_ativa') === 'on' ? '1' : '';
  vals.retirada_ativa = fd.get('retirada_ativa') === 'on' ? '1' : '';
  if (fd.get('superfrete_token_remove') === 'on') vals.superfrete_token = '';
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
  revalidatePath('/admin/descontos');
  revalidatePath('/', 'layout');
  redirect('/admin/descontos/?ok=1');
}
