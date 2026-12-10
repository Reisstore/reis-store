import Link from 'next/link';
import { redirect } from 'next/navigation';
import Crumbs from '@/components/Crumbs';
import PasswordInput from '@/components/PasswordInput';
import { SITE } from '@/lib/config';
import { db } from '@/lib/db';
import { brl } from '@/lib/money';
import { currentCustomer } from '@/lib/customer';
import { register, login, logout, updateProfile } from './actions';

export const metadata = { title: 'Minha conta', robots: { index: false } };
export const dynamic = 'force-dynamic';

async function find(fd: FormData) {
  'use server';
  const code = String(fd.get('code') ?? '').trim().replace(/^#/, '').toUpperCase();
  if (code) redirect(`/pedido/${encodeURIComponent(code)}/`);
}
const ST: Record<string, string> = { pendente: 'Aguardando pagamento', pago: 'Pago · preparando envio', enviado: 'Enviado', entregue: 'Entregue', cancelado: 'Cancelado' };
const inp = 'input';

export default async function Conta({ searchParams }: { searchParams: { aba?: string; erro?: string; email?: string; ok?: string; bemvindo?: string; next?: string } }) {
  const me = await currentCustomer();
  const wa = `https://wa.me/${SITE.whatsapp}`;
  if (!me) {
    const tab = searchParams.aba === 'criar' ? 'criar' : 'entrar';
    const nx = searchParams.next ?? '';
    return (
      <div className="container-rs py-8">
        <Crumbs items={[{ name: 'Início', href: '/' }, { name: 'Minha conta' }]} />
        <div className="mx-auto mt-6 max-w-[440px]">
          <div className="mb-6 grid grid-cols-2 border-b border-line text-center text-[14px]">
            <Link href={`/conta/?aba=entrar${nx ? `&next=${encodeURIComponent(nx)}` : ''}`} className={`pb-3 ${tab === 'entrar' ? 'border-b-2 border-black font-semibold' : 'text-neutral-500'}`}>Entrar</Link>
            <Link href={`/conta/?aba=criar${nx ? `&next=${encodeURIComponent(nx)}` : ''}`} className={`pb-3 ${tab === 'criar' ? 'border-b-2 border-black font-semibold' : 'text-neutral-500'}`}>Criar conta</Link>
          </div>
          {searchParams.erro && <p className="mb-4 rounded-md border border-red-200 bg-red-50 p-3 text-[13px] text-red-700">{searchParams.erro}</p>}
          {tab === 'entrar' ? (
            <form action={login} className="space-y-4">
              <input type="hidden" name="next" value={nx} />
              <h1 className="text-[22px] font-semibold tracking-[.04em]">Entrar na sua conta</h1>
              <div><label className="label">E-mail</label><input name="email" type="email" required defaultValue={searchParams.email} autoComplete="email" className={inp} /></div>
              <div><label className="label">Senha</label><PasswordInput name="password" autoComplete="current-password" required /></div>
              <button className="btn-gold w-full">Entrar</button>
              <p className="text-center text-[12px] text-neutral-600">Esqueceu a senha? <a href={`${wa}?text=${encodeURIComponent('Olá! Esqueci a senha da minha conta no site.')}`} target="_blank" rel="noopener" className="underline">Fale com a gente no WhatsApp</a></p>
            </form>
          ) : (
            <form action={register} className="space-y-4">
              <input type="hidden" name="next" value={nx} />
              <h1 className="text-[22px] font-semibold tracking-[.04em]">Criar conta</h1>
              <p className="text-[13px] text-neutral-600">Compre mais rápido, acompanhe seus pedidos e receba ofertas exclusivas.</p>
              <div><label className="label">Nome e sobrenome</label><input name="name" required autoComplete="name" className={inp} /></div>
              <div><label className="label">E-mail</label><input name="email" type="email" required autoComplete="email" className={inp} /></div>
              <div><label className="label">WhatsApp (com DDD)</label><input name="phone" required inputMode="tel" autoComplete="tel" placeholder="(35) 99999-9999" className={inp} /></div>
              <div><label className="label">Crie uma senha (mín. 6 caracteres)</label><PasswordInput name="password" autoComplete="new-password" required minLength={6} /></div>
              <label className="flex items-start gap-2 text-[12px]"><input type="checkbox" name="marketing" defaultChecked className="mt-0.5 accent-black" /> Quero receber ofertas e lançamentos pelo WhatsApp e e-mail</label>
              <label className="flex items-start gap-2 text-[12px]"><input type="checkbox" name="aceite" required className="mt-0.5 accent-black" /> <span>Li e aceito a <Link href="/politica-de-privacidade/" className="underline" target="_blank">Política de Privacidade</Link></span></label>
              <button className="btn-gold w-full">Criar minha conta</button>
            </form>
          )}
          <div className="mt-10 border-t border-line pt-6">
            <p className="text-[14px] font-semibold">Acompanhar um pedido sem conta</p>
            <form action={find} className="mt-3 flex"><input name="code" required placeholder="Número do pedido" className={inp} /><button className="shrink-0 bg-black px-5 text-[13px] text-white">Ver pedido</button></form>
          </div>
        </div>
      </div>
    );
  }
  const orders = await db.order.findMany({ where: { email: { equals: me.email, mode: 'insensitive' } }, orderBy: { createdAt: 'desc' }, take: 30, include: { items: true } });
  return (
    <div className="container-rs py-8">
      <Crumbs items={[{ name: 'Início', href: '/' }, { name: 'Minha conta' }]} />
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-[24px] font-semibold tracking-[.04em] md:text-[30px]">Olá, {me.name.split(' ')[0]}!</h1>
        <form action={logout}><button className="text-[13px] underline">Sair</button></form>
      </div>
      {searchParams.bemvindo && <p className="mt-4 rounded-md border border-green-200 bg-green-50 p-3 text-[13px] text-green-800">Conta criada! Agora é só aproveitar 🖤</p>}
      {searchParams.ok && <p className="mt-4 rounded-md border border-green-200 bg-green-50 p-3 text-[13px] text-green-800">Dados salvos ✓</p>}
      {searchParams.erro && <p className="mt-4 rounded-md border border-red-200 bg-red-50 p-3 text-[13px] text-red-700">{searchParams.erro}</p>}
      <div className="mt-6 grid gap-8 lg:grid-cols-[1.3fr_1fr]">
        <section>
          <h2 className="mb-3 text-[16px] font-semibold">Meus pedidos</h2>
          {orders.length ? (
            <div className="divide-y divide-line border border-line">
              {orders.map((o) => (
                <Link key={o.id} href={`/pedido/${o.code}/`} className="flex items-center gap-3 p-4 hover:bg-panel">
                  {o.items[0]?.image ? <img src={o.items[0].image} alt="" className="h-14 w-14 object-cover" /> : <span className="h-14 w-14 bg-panel" />}
                  <span className="flex-1 text-[13px]"><b className="font-semibold">Pedido #{o.code}</b><span className="block text-neutral-500">{o.createdAt.toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' })} · {o.items.reduce((a, i) => a + i.qty, 0)} item(s) · {ST[o.status] ?? o.status}</span></span>
                  <span className="text-[14px] font-semibold">{brl(o.total)}</span>
                </Link>
              ))}
            </div>
          ) : <p className="border border-line p-6 text-center text-[13px] text-neutral-600">Você ainda não fez pedidos. <Link href="/produtos/" className="underline">Ver produtos</Link></p>}
        </section>
        <section>
          <h2 className="mb-3 text-[16px] font-semibold">Meus dados</h2>
          <form action={updateProfile} className="space-y-3 border border-line p-4">
            <div><label className="label">Nome</label><input name="name" defaultValue={me.name} className={inp} /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><label className="label">WhatsApp</label><input name="phone" defaultValue={me.phone} className={inp} /></div>
              <div><label className="label">CPF</label><input name="cpf" defaultValue={me.cpf ?? ''} className={inp} inputMode="numeric" /></div>
            </div>
            <p className="pt-1 text-[12px] text-neutral-500">E-mail: {me.email}</p>
            <p className="pt-2 text-[13px] font-semibold">Endereço de entrega</p>
            <div className="grid grid-cols-3 gap-3">
              <div><label className="label">CEP</label><input name="cep" defaultValue={me.cep ?? ''} className={inp} inputMode="numeric" /></div>
              <div className="col-span-2"><label className="label">Rua</label><input name="street" defaultValue={me.street ?? ''} className={inp} /></div>
              <div><label className="label">Número</label><input name="number" defaultValue={me.number ?? ''} className={inp} /></div>
              <div className="col-span-2"><label className="label">Complemento</label><input name="complement" defaultValue={me.complement ?? ''} className={inp} /></div>
              <div><label className="label">Bairro</label><input name="district" defaultValue={me.district ?? ''} className={inp} /></div>
              <div><label className="label">Cidade</label><input name="city" defaultValue={me.city ?? ''} className={inp} /></div>
              <div><label className="label">UF</label><input name="state" defaultValue={me.state ?? ''} maxLength={2} className={inp} /></div>
            </div>
            <div><label className="label">Nova senha (deixe vazio para manter)</label><PasswordInput name="password" autoComplete="new-password" required={false} /></div>
            <label className="flex items-center gap-2 text-[12px]"><input type="checkbox" name="marketing" defaultChecked={me.marketing} className="accent-black" /> Receber ofertas pelo WhatsApp e e-mail</label>
            <button className="btn-gold w-full">Salvar</button>
          </form>
        </section>
      </div>
    </div>
  );
}
