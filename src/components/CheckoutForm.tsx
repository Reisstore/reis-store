'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useCart } from './CartProvider';
import { brl } from '@/lib/money';

const UF = 'AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO'.split(' ');
const mask = {
  cpf: (v: string) => v.replace(/\D/g, '').slice(0, 11).replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d{1,2})$/, '$1-$2'),
  cep: (v: string) => v.replace(/\D/g, '').slice(0, 8).replace(/(\d{5})(\d)/, '$1-$2'),
  phone: (v: string) => v.replace(/\D/g, '').slice(0, 11).replace(/(\d{2})(\d)/, '($1) $2').replace(/(\d{5})(\d{1,4})$/, '$1-$2'),
};

export default function CheckoutForm({ pixPct }: { pixPct: number }) {
  const { items, subtotal } = useCart();
  const [f, setF] = useState({ name: '', email: '', phone: '', cpf: '', cep: '', street: '', number: '', complement: '', district: '', city: '', state: '' });
  const [method, setMethod] = useState<'pix' | 'cartao'>('pix');
  const [ship, setShip] = useState<{ price: number; free: boolean; prazo: string } | null>(null);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const v = (mask as any)[k] ? (mask as any)[k](e.target.value) : e.target.value;
    setF((x) => ({ ...x, [k]: v }));
  };

  // CEP: busca endereço (ViaCEP) e calcula frete
  useEffect(() => {
    const c = f.cep.replace(/\D/g, '');
    if (c.length !== 8) { setShip(null); return; }
    fetch('/api/frete/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ cep: c, subtotal }) }).then((r) => r.json()).then((s) => !s.error && setShip(s));
    fetch(`https://viacep.com.br/ws/${c}/json/`).then((r) => r.json()).then((a) => {
      if (!a.erro) setF((x) => ({ ...x, street: x.street || a.logradouro, district: x.district || a.bairro, city: a.localidade, state: a.uf }));
    }).catch(() => {});
  }, [f.cep, subtotal]);

  if (!items.length) return <div className="py-20 text-center text-mute">Sua sacola está vazia. <Link href="/" className="text-gold underline">Ver produtos</Link></div>;

  const pixUnitTotal = items.reduce((s, i) => s + (Math.round(i.price * (100 - pixPct)) / 100) * i.qty, 0);
  const discount = method === 'pix' ? subtotal - pixUnitTotal : 0;
  const total = subtotal - discount + (ship?.price ?? 0);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setErr(''); setBusy(true);
    try {
      const r = await fetch('/api/checkout/', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...f, method, items: items.map((i) => ({ variantId: i.variantId, qty: i.qty })) }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error);
      window.location.href = d.url;
    } catch (e: any) { setErr(e.message || 'Erro ao finalizar'); setBusy(false); }
  };

  const field = (k: keyof typeof f, label: string, p: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div className={p.className}><label className="label">{label}</label><input {...p} className="input" value={f[k]} onChange={set(k)} /></div>
  );

  return (
    <form onSubmit={submit} className="grid gap-8 lg:grid-cols-[1fr_400px]">
      <div className="space-y-8">
        <section className="rounded-2xl border border-line p-5">
          <h2 className="mb-4 text-sm font-extrabold uppercase tracking-widest text-gold">1. Seus dados</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {field('name', 'Nome completo', { required: true, autoComplete: 'name', className: 'md:col-span-2' })}
            {field('email', 'E-mail', { required: true, type: 'email', autoComplete: 'email' })}
            {field('phone', 'WhatsApp', { required: true, inputMode: 'tel', autoComplete: 'tel', placeholder: '(35) 99999-9999' })}
            {field('cpf', 'CPF', { required: true, inputMode: 'numeric', placeholder: '000.000.000-00' })}
          </div>
        </section>
        <section className="rounded-2xl border border-line p-5">
          <h2 className="mb-4 text-sm font-extrabold uppercase tracking-widest text-gold">2. Entrega</h2>
          <div className="grid gap-4 md:grid-cols-6">
            {field('cep', 'CEP', { required: true, inputMode: 'numeric', autoComplete: 'postal-code', className: 'md:col-span-2' })}
            {field('street', 'Rua', { required: true, autoComplete: 'address-line1', className: 'md:col-span-4' })}
            {field('number', 'Número', { required: true, className: 'md:col-span-2' })}
            {field('complement', 'Complemento', { className: 'md:col-span-4' })}
            {field('district', 'Bairro', { required: true, className: 'md:col-span-2' })}
            {field('city', 'Cidade', { required: true, className: 'md:col-span-3' })}
            <div><label className="label">UF</label><select required className="input" value={f.state} onChange={set('state')}><option value="" />{UF.map((u) => <option key={u}>{u}</option>)}</select></div>
          </div>
          {ship && <p className="mt-4 rounded-lg bg-panel p-3 text-sm">{ship.free ? <b className="text-gold">Frete grátis</b> : <>Frete: <b>{brl(ship.price)}</b></>} <span className="text-mute">· {ship.prazo}</span></p>}
        </section>
        <section className="rounded-2xl border border-line p-5">
          <h2 className="mb-4 text-sm font-extrabold uppercase tracking-widest text-gold">3. Pagamento</h2>
          <div className="grid gap-3 md:grid-cols-2">
            {([['pix', `Pix · ${pixPct}% OFF`, 'Aprovação na hora'], ['cartao', 'Cartão de crédito', 'Em até 12x']] as const).map(([v, t, s]) => (
              <label key={v} className={`cursor-pointer rounded-xl border-2 p-4 ${method === v ? 'border-gold bg-panel' : 'border-line'}`}>
                <input type="radio" name="m" className="sr-only" checked={method === v} onChange={() => setMethod(v)} />
                <b className="block">{t}</b><span className="text-xs text-mute">{s}</span>
              </label>
            ))}
          </div>
          <p className="mt-3 text-xs text-mute">Você será levado ao ambiente seguro do Mercado Pago para concluir o pagamento.</p>
        </section>
      </div>
      <aside className="h-fit rounded-2xl border border-line bg-panel p-5 lg:sticky lg:top-28">
        <h2 className="mb-4 text-sm font-extrabold uppercase tracking-widest">Resumo</h2>
        {items.map((i) => (
          <div key={i.variantId} className="flex gap-3 border-b border-line py-3 text-sm">
            {i.image && <img src={i.image} alt="" className="h-14 w-14 rounded-lg object-cover" />}
            <div className="flex-1"><p className="line-clamp-2">{i.name}</p><p className="text-xs text-mute">Tam. {i.size} · {i.qty}x</p></div>
            <b>{brl(i.price * i.qty)}</b>
          </div>
        ))}
        <div className="mt-4 space-y-1 text-sm">
          <div className="flex justify-between"><span>Subtotal</span><span>{brl(subtotal)}</span></div>
          {discount > 0 && <div className="flex justify-between text-gold"><span>Desconto Pix</span><span>-{brl(discount)}</span></div>}
          <div className="flex justify-between"><span>Frete</span><span>{ship ? (ship.free ? 'Grátis' : brl(ship.price)) : 'informe o CEP'}</span></div>
          <div className="flex justify-between border-t border-line pt-3 text-lg font-extrabold"><span>Total</span><span>{brl(total)}</span></div>
          {method === 'cartao' && <p className="text-right text-xs text-mute">ou 12x de {brl(total / 12)}</p>}
        </div>
        {err && <p className="mt-4 rounded-lg bg-red-950 p-3 text-sm text-red-300">{err}</p>}
        <button disabled={busy || !ship} className="btn-gold mt-5 w-full py-4 disabled:opacity-50">{busy ? 'Aguarde...' : method === 'pix' ? 'Pagar com Pix' : 'Pagar com cartão'}</button>
      </aside>
    </form>
  );
}
