// Autenticação do painel /admin.
// Senha: ADMIN_PASSWORD (variável de ambiente) OU, se ela não existir, a senha criada no próprio painel
// no primeiro acesso (guardada com scrypt na tabela Setting, chave "admin_hash").
import crypto from 'node:crypto';
import { cookies } from 'next/headers';
import { db } from './db';

const COOKIE = 'rs_admin';

async function storedHash() {
  const r = await db.setting.findUnique({ where: { key: 'admin_hash' } });
  return r?.value ?? null;
}
/** Segredo da sessão: muda quando a senha muda (derruba sessões antigas). */
async function sessionSecret() {
  if (process.env.ADMIN_PASSWORD) return 'env:' + crypto.createHash('sha256').update(process.env.ADMIN_PASSWORD).digest('hex');
  const h = await storedHash();
  return h ? 'db:' + h : null;
}
async function token() {
  const s = await sessionSecret();
  return s ? crypto.createHmac('sha256', s).update('reis-admin-session').digest('hex') : null;
}

export async function hasPassword() {
  return !!process.env.ADMIN_PASSWORD || !!(await storedHash());
}

export async function checkPassword(pw: string) {
  if (process.env.ADMIN_PASSWORD) {
    const a = Buffer.from(pw), b = Buffer.from(process.env.ADMIN_PASSWORD);
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  }
  const h = await storedHash();
  if (!h) return false;
  const [salt, hash] = h.split(':');
  const calc = crypto.scryptSync(pw, salt, 64).toString('hex');
  return crypto.timingSafeEqual(Buffer.from(calc), Buffer.from(hash));
}

export async function setPassword(pw: string) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(pw, salt, 64).toString('hex');
  await db.setting.upsert({ where: { key: 'admin_hash' }, update: { value: `${salt}:${hash}` }, create: { key: 'admin_hash', value: `${salt}:${hash}` } });
}

export async function startSession() {
  const t = await token();
  if (t) cookies().set(COOKIE, t, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 * 30 });
}
export async function isAdmin() {
  const t = await token();
  const c = cookies().get(COOKIE)?.value;
  return !!t && !!c && c.length === t.length && crypto.timingSafeEqual(Buffer.from(c), Buffer.from(t));
}
export function endSession() { cookies().delete(COOKIE); }
