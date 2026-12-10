'use server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { db } from '@/lib/db';
import { hashPass, checkPass, startCustomerSession, endCustomerSession, currentCustomer } from '@/lib/customer';

const back = (tab: string, msg: string, extra = '') => redirect(`/conta/?aba=${tab}&erro=${encodeURIComponent(msg)}${extra}`);
const s = (fd: FormData, k: string, max = 120) => String(fd.get(k) ?? '').trim().slice(0, max);
const next = (fd: FormData) => { const n = s(fd, 'next', 200); return n.startsWith('/') && !n.startsWith('//') ? n : '/conta/'; };

export async function register(fd: FormData) {
  const name = s(fd, 'name'), email = s(fd, 'email').toLowerCase(), phone = s(fd, 'phone', 20).replace(/\D/g, ''), pw = String(fd.get('password') ?? '');
  if (name.split(' ').length < 2) back('criar', 'Informe nome e sobrenome');
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) back('criar', 'E-mail inválido');
  if (phone.length < 10) back('criar', 'Informe o WhatsApp com DDD');
  if (pw.length < 6) back('criar', 'A senha precisa ter pelo menos 6 caracteres');
  if (fd.get('aceite') !== 'on') back('criar', 'É preciso aceitar a Política de Privacidade');
  if (await db.customer.findUnique({ where: { email } })) back('entrar', 'Este e-mail já tem cadastro. Entre com a sua senha.', `&email=${encodeURIComponent(email)}`);
  const c = await db.customer.create({ data: { name, email, phone, passHash: hashPass(pw), marketing: fd.get('marketing') === 'on', lastLoginAt: new Date(), lastSeenAt: new Date(), visits: 1 } });
  await startCustomerSession(c);
  redirect(next(fd) === '/conta/' ? '/conta/?bemvindo=1' : next(fd));
}

export async function login(fd: FormData) {
  const email = s(fd, 'email').toLowerCase(), pw = String(fd.get('password') ?? '');
  const c = await db.customer.findUnique({ where: { email } });
  if (!c || !checkPass(pw, c.passHash)) back('entrar', 'E-mail ou senha incorretos', `&email=${encodeURIComponent(email)}`);
  await db.customer.update({ where: { id: c!.id }, data: { lastLoginAt: new Date(), lastSeenAt: new Date() } });
  await startCustomerSession(c!);
  redirect(next(fd));
}

export async function logout() { endCustomerSession(); redirect('/'); }

export async function updateProfile(fd: FormData) {
  const me = await currentCustomer();
  if (!me) redirect('/conta/');
  const data = {
    name: s(fd, 'name') || me!.name, phone: s(fd, 'phone', 20).replace(/\D/g, '') || me!.phone, cpf: s(fd, 'cpf', 14).replace(/\D/g, '') || null,
    cep: s(fd, 'cep', 9).replace(/\D/g, '') || null, street: s(fd, 'street') || null, number: s(fd, 'number', 20) || null, complement: s(fd, 'complement') || null,
    district: s(fd, 'district') || null, city: s(fd, 'city') || null, state: s(fd, 'state', 2).toUpperCase() || null, marketing: fd.get('marketing') === 'on',
  };
  const pw = String(fd.get('password') ?? '');
  const upd: Record<string, unknown> = { ...data };
  if (pw) { if (pw.length < 6) redirect('/conta/?erro=' + encodeURIComponent('A nova senha precisa ter pelo menos 6 caracteres')); upd.passHash = hashPass(pw); }
  const c = await db.customer.update({ where: { id: me!.id }, data: upd });
  if (pw) await startCustomerSession(c);
  revalidatePath('/conta');
  redirect('/conta/?ok=1');
}
