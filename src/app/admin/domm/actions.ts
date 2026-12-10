'use server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { db } from '@/lib/db';
import { isAdmin } from '@/lib/auth';
import { parseDomm } from '@/lib/dommCollector';
import { dommDiff, applyDomm } from '@/lib/dommSync';

const KEY = 'domm_coleta';

export async function loadColeta() {
  const r = await db.setting.findUnique({ where: { key: KEY } });
  return r?.value ? parseDomm(r.value) : null;
}

export async function previewDomm(fd: FormData) {
  if (!(await isAdmin())) throw new Error('não autorizado');
  const raw = String(fd.get('raw') ?? '').trim();
  const data = parseDomm(raw);
  if (!data || !Object.keys(data).length) redirect('/admin/domm/?erro=' + encodeURIComponent('Não reconheci o texto. Rode o favorito no site da DOMM e cole o resultado inteiro.'));
  await db.setting.upsert({ where: { key: KEY }, update: { value: raw }, create: { key: KEY, value: raw } });
  redirect('/admin/domm/?ver=1');
}

export async function applyDommAction(fd: FormData) {
  if (!(await isAdmin())) throw new Error('não autorizado');
  const data = await loadColeta();
  if (!data) redirect('/admin/domm/?erro=' + encodeURIComponent('Cole uma coleta antes de aplicar.'));
  const diff = await dommDiff(data);
  const r = await applyDomm(diff, { zerarSumidos: fd.get('zerar') === 'on', criarTamanhos: fd.get('criar') === 'on' });
  const at = new Date().toISOString();
  await db.setting.upsert({ where: { key: 'domm_ultima_sync' }, update: { value: at }, create: { key: 'domm_ultima_sync', value: at } });
  await db.setting.delete({ where: { key: KEY } }).catch(() => null);
  revalidatePath('/', 'layout');
  redirect(`/admin/domm/?ok=${r.atualizados}&novos=${r.criados}`);
}
