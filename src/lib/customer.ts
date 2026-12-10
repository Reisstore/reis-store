// Conta do cliente na loja: cadastro, login e sessão (cookie assinado).
import crypto from 'node:crypto';
import { cookies } from 'next/headers';
import { db } from './db';

const COOKIE = 'rs_cliente';

async function secret() {
  if (process.env.SESSION_SECRET) return process.env.SESSION_SECRET;
  const k = 'cliente_secret';
  const s = await db.setting.findUnique({ where: { key: k } });
  if (s) return s.value;
  const v = crypto.randomBytes(32).toString('hex');
  await db.setting.upsert({ where: { key: k }, update: {}, create: { key: k, value: v } });
  return (await db.setting.findUnique({ where: { key: k } }))!.value;
}
const sign = async (id: number, passHash: string) => crypto.createHmac('sha256', await secret()).update(`${id}:${passHash.slice(-16)}`).digest('hex');

export function hashPass(pw: string) {
  const salt = crypto.randomBytes(16).toString('hex');
  return `${salt}:${crypto.scryptSync(pw, salt, 64).toString('hex')}`;
}
export function checkPass(pw: string, stored: string) {
  const [salt, hash] = stored.split(':');
  if (!salt || !hash) return false;
  const calc = crypto.scryptSync(pw, salt, 64).toString('hex');
  return crypto.timingSafeEqual(Buffer.from(calc), Buffer.from(hash));
}
export async function startCustomerSession(c: { id: number; passHash: string }) {
  cookies().set(COOKIE, `${c.id}.${await sign(c.id, c.passHash)}`, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 * 90 });
}
export function endCustomerSession() { cookies().delete(COOKIE); }

/** Cliente logado (ou null). */
export async function currentCustomer() {
  const v = cookies().get(COOKIE)?.value;
  if (!v) return null;
  const [idS, sig] = v.split('.');
  const id = Number(idS);
  if (!id || !sig) return null;
  const c = await db.customer.findUnique({ where: { id } }).catch(() => null);
  if (!c) return null;
  const ok = await sign(c.id, c.passHash);
  return ok.length === sig.length && crypto.timingSafeEqual(Buffer.from(ok), Buffer.from(sig)) ? c : null;
}
export type Me = NonNullable<Awaited<ReturnType<typeof currentCustomer>>>;
