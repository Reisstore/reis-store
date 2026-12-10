'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useCart } from './CartProvider';
import { brl, parcelas } from '@/lib/money';
import { usePay } from './PayProvider';
import { shipTitle, shipPrazo } from '@/lib/shipText';
import FreeShippingBar, { saveCep } from './FreeShippingBar';
import { PixMark, NuMark, CardMark } from './PayIcons';
import { SITE } from '@/lib/config';

const UF = 'AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO'.split(' ');
const mask = {
  cpf: (v: string) => v.replace(/\D/g, '').slice(0, 11).replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d{1,2})$/, '$1-$2'),
  cep: (v: string) => v.replace(/\D/g, '').slice(0, 8).replace(/(\d{5})(\d)/, '$1-$2'),
  phone: (v: string) => v.replace(/\D/g, '').slice(0, 11).replace(/(\d{2})(\d)/, '($1) $2').replace(/(\d{5})(\d{1,4})$/, '$1-$2'),
};

type MeData = { name: string; email: string; phone: string; cpf: string; cep: string; street: string; number: string; complement: string; district: string; city: string; state: string };
export default function CheckoutForm({ pixManual, me }: { pixManual: boolean; me?: MeData | null }) {
  const { items, subtotal } = useCart();
  const pay = usePay();
  const [f, setF] = useState(me ?? { name: '', email: '', phone: '', cpf: '', cep: '', street: '', number: '', complement: '', district: '', city: '', state: '' });
  const [method, setMethod] = useState<'pix' | 'cartao' | 'nupay'>('pix');
  type Opt = { id: string; name: string; company: string; price: number; days: number; free: boolean; source?: string; km?: number; exact?: boolean };
  const [opts, setOpts] = useState<Opt[]>([]);
  const [shipId, setShipId] = useState('');
  const [shipErr, setShipErr] = useState('');
  const [couponIn, setCouponIn] = useState('');
  const [coupon, setCoupon] = useState<{ code: string; discount: number } | null>(null);
  const [couponErr, setCouponErr] = useState('');
  const ship = opts.find((o) => o.id === shipId) ?? null;
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const v = (mask as any)[k] ? (mask as any)[k](e.target.value) : e.target.value;
    setF((x) => ({ ...x, [k]: v }));
  };

  // CEP: busca endereço (ViaCEP) e cota o frete (SuperFrete) com os itens da sacola
  const cartKey = items.map((i) => `${i.variantId}:${i.qty}`).join(',');
  useEffect(() => {
    const c = f.cep.replace(/\D/g, '');
    if (c.length !== 8) { setOpts([]); setShipId(''); return; }
    setShipErr('');
    fetch('/api/frete/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ cep: c, items: items.map((i) => ({ variantId: i.variantId, qty: i.qty })), address: { street: f.street, number: f.number, district: f.district } }) })
      .then((r) => r.json()).then((d) => {
        if (d.error) { setShipErr(d.error); setOpts([]); setShipId(''); return; }
        setOpts(d.options); saveCep(c); setShipId((cur) => (d.options.some((o: Opt) => o.id === cur) ? cur : d.options[0]?.id ?? ''));
      });
    fetch(`https://viacep.com.br/ws/${c}/json/`).then((r) => r.json()).then((a) => {
      if (!a.erro) setF((x) => ({ ...x, street: x.street || a.logradouro, district: x.district || a.bairro, city: a.localidade, state: a.uf }));
    }).catch(() => {});
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [f.cep, cartKey]);

  // Entrega própria: recalcula pelo endereço exato (rua + número) quando o cliente termina de digitar
  const hasLocal = opts.some((o) => o.source === 'local');
  useEffect(() => {
    const c = f.cep.replace(/\D/g, '');
    if (!hasLocal || c.length !== 8 || !f.street || !f.number) return;
    const t = setTimeout(() => {
      fetch('/api/frete/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ cep: c, items: items.map((i) => ({ variantId: i.variantId, qty: i.qty })), address: { street: f.street, number: f.number, district: f.district } }) })
        .then((r) => r.json()).then((d) => { if (!d.error) { setOpts(d.options); setShipId((cur) => (d.options.some((o: Opt) => o.id === cur) ? cur : d.options[0]?.id ?? '')); } }).catch(() => {});
    }, 900);
    return () => clearTimeout(t);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasLocal, f.street, f.number, f.district]);

  if (!items.length) return <div className="py-20 text-center text-mute">Sua sacola está vazia. <Link href="/" className="text-gold underline">Ver produtos</Link></div>;

  const r2 = (v: number) => Math.round(v * 100) / 100;
  const couponDiscount = coupon?.discount ?? 0;
  const pct = method === 'pix' ? pay.pix : method === 'nupay' ? pay.nupay : 0;
  const discount = r2(((subtotal - couponDiscount) * pct) / 100);
  const base = r2(subtotal - couponDiscount + (ship?.price ?? 0));
  const totalFor = (p: number) => r2(subtotal - couponDiscount - r2(((subtotal - couponDiscount) * p) / 100) + (ship?.price ?? 0));
  const total = r2(subtotal - couponDiscount - discount + (ship?.price ?? 0));
  const applyCoupon = async () => {
    setCouponErr('');
    const r = await fetch('/api/cupom/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code: couponIn, subtotal }) });
    const d = await r.json();
    if (!r.ok) { setCoupon(null); setCouponErr(d.error); } else setCoupon({ code: d.code, discount: d.discount });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setErr(''); setBusy(true);
    try {
      const r = await fetch('/api/checkout/', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...f, method, shippingId: shipId, coupon: coupon?.code, items: items.map((i) => ({ variantId: i.variantId, qty: i.qty })) }),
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
          {shipErr && <p className="mt-4 text-sm text-red-600">{shipErr}</p>}
          {opts.length > 0 && (
            <div className="mt-4 space-y-2">
              <p className="label">Forma de envio</p>
              {opts.map((o) => (
                <label key={o.id} className={`flex cursor-pointer items-center justify-between rounded-xl border-2 p-3 text-sm ${shipId === o.id ? 'border-gold bg-panel' : 'border-line'}`}>
                  <span className="flex items-center gap-3"><input type="radio" name="ship" checked={shipId === o.id} onChange={() => setShipId(o.id)} className="accent-[#d6b276]" />
                    <span><b>{shipTitle(o)}</b>{o.source === 'local' && <span className="ml-2 rounded-sm bg-black px-1.5 py-0.5 align-middle text-[10px] font-semibold uppercase tracking-wide text-white">⚡ Mais rápido</span>}<br /><span className="text-xs text-mute">{shipPrazo(o, true)}</span></span></span>
                  <b className={o.free ? 'text-gold' : ''}>{o.free ? 'Grátis' : brl(o.price)}</b>
                </label>
              ))}
            </div>
          )}
        </section>
        <section className="rounded-2xl border border-line p-5">
          <h2 className="mb-4 text-sm font-extrabold uppercase tracking-widest text-gold">3. Pagamento</h2>
          <div className="space-y-2.5">
            {([
              ['pix', <PixMark key="i" size={22} />, 'Pix', pay.pix, pixManual ? 'Pague pelo app do seu banco com QR Code ou Copia e Cola' : 'Aprovação na hora pelo app do seu banco', 'bg-[#e7f6ec] text-ok'],
              ...(pay.nupayOn ? [['nupay', <NuMark key="i" size={22} />, 'NuPay · cartão ou saldo Nubank', pay.nupay, 'Cartão de crédito Nubank em até 12x ou saldo da conta, aprovado no app do Nubank', 'bg-[#f3e8fb] text-[#820ad1]']] : []),
              ['cartao', <CardMark key="i" size={22} />, pay.nupayOn ? 'Cartão de outros bancos' : 'Cartão de crédito', 0, `Em até ${parcelas(base || subtotal)}x sem juros`, ''],
            ] as [typeof method, React.ReactNode, string, number, string, string][]).map(([v, icon, t, off, sub, tag]) => (
              <label key={v} className={`flex cursor-pointer items-center gap-3 rounded-xl border-2 p-4 transition ${method === v ? 'border-black bg-panel' : 'border-line hover:border-neutral-400'}`}>
                <input type="radio" name="m" className="h-4 w-4 accent-black" checked={method === v} onChange={() => setMethod(v)} />
                <span className="grid w-7 place-items-center">{icon}</span>
                <span className="flex-1">
                  <b className="flex flex-wrap items-center gap-2 text-[15px] font-semibold">{t}{off > 0 && <span className={`rounded-sm px-1.5 py-0.5 text-[11px] font-semibold ${tag}`}>{off}% OFF</span>}</b>
                  <span className="text-xs text-mute">{sub}</span>
                </span>
                <span className="text-right text-sm font-semibold">{ship ? brl(totalFor(off)) : ''}</span>
              </label>
            ))}
          </div>
          <p className="mt-3 text-xs text-mute">
            {method === 'pix' && <>O QR Code aparece na próxima tela. O pagamento vai direto para a conta da <b>Reis Store · CNPJ {SITE.cnpj}</b>. Na próxima tela mostramos o nome exato que vai aparecer no app do seu banco, para você conferir antes de confirmar.</>}
            {method === 'nupay' && <>Na próxima tela você é levado ao app do Nubank para aprovar o pagamento com segurança. A confirmação é automática.</>}
            {method === 'cartao' && <>Na próxima tela você paga no ambiente seguro do nosso parceiro de pagamentos. Não guardamos os dados do seu cartão.</>}
          </p>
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
        <div className="mt-4 flex gap-2">
          <input value={couponIn} onChange={(e) => setCouponIn(e.target.value.toUpperCase())} placeholder="Cupom de desconto" className="input min-w-0 py-2" />
          <button type="button" onClick={applyCoupon} className="btn-ghost shrink-0 px-4 py-2">Aplicar</button>
        </div>
        {couponErr && <p className="mt-1 text-xs text-red-600">{couponErr}</p>}
        <div className="mt-4 space-y-1 text-sm">
          <div className="mb-3"><FreeShippingBar subtotal={subtotal} cep={f.cep} /></div>
          <div className="flex justify-between"><span>Subtotal</span><span>{brl(subtotal)}</span></div>
          {coupon && <div className="flex justify-between text-gold"><span>Cupom {coupon.code} <button type="button" className="text-xs text-mute underline" onClick={() => { setCoupon(null); setCouponIn(''); }}>remover</button></span><span>-{brl(coupon.discount)}</span></div>}
          {discount > 0 && <div className={`flex justify-between ${method === 'nupay' ? 'text-[#820ad1]' : 'text-ok'}`}><span>Desconto {method === 'nupay' ? 'NuPay' : 'Pix'} ({pct}%)</span><span>-{brl(discount)}</span></div>}
          <div className="flex justify-between"><span>Frete</span><span>{ship ? (ship.free ? 'Grátis' : brl(ship.price)) : 'informe o CEP'}</span></div>
          <div className="flex justify-between border-t border-line pt-3 text-lg font-extrabold"><span>Total</span><span>{brl(total)}</span></div>
          {method === 'cartao' && <p className="text-right text-xs text-mute">em até {parcelas(total)}x de {brl(total / parcelas(total))} sem juros</p>}
        </div>
        {err && <p className="mt-4 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">{err}</p>}
        <button disabled={busy || !ship} className="btn-gold mt-5 w-full py-4 disabled:opacity-50">{busy ? 'Aguarde...' : method === 'pix' ? 'Pagar com Pix' : method === 'nupay' ? 'Pagar com NuPay' : 'Pagar com cartão'}</button>
        <div className="mt-4 space-y-1.5 text-[12px] text-mute">
          <p className="flex items-center gap-2"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg> Compra segura · conexão criptografada</p>
          <p className="flex items-center gap-2"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18 3v4h-4M6 21v-4h4" /></svg> Troca fácil em até 7 dias</p>
          <p className="flex items-center gap-2"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6" /></svg> Reis Store · CNPJ {SITE.cnpj}</p>
        </div>
      </aside>
    </form>
  );
}
