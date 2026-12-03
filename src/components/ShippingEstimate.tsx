'use client';
import { useState } from 'react';
import { brl } from '@/lib/money';
type Opt = { id: string; name: string; company: string; price: number; days: number; free: boolean };
export default function ShippingEstimate({ variantId }: { variantId: number | null }) {
  const [cep, setCep] = useState('');
  const [opts, setOpts] = useState<Opt[] | null>(null);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  if (!variantId) return null;
  const calc = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true); setErr('');
    const r = await fetch('/api/frete/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ cep, items: [{ variantId, qty: 1 }] }) });
    const d = await r.json(); setBusy(false);
    if (!r.ok) { setErr(d.error); setOpts(null); } else setOpts(d.options);
  };
  return (
    <div className="mt-6 rounded-xl border border-line p-4">
      <form onSubmit={calc} className="flex gap-2">
        <input value={cep} onChange={(e) => setCep(e.target.value.replace(/\D/g, '').slice(0, 8).replace(/(\d{5})(\d)/, '$1-$2'))} placeholder="Calcule o frete: seu CEP" inputMode="numeric" className="input py-2" />
        <button className="btn-ghost shrink-0 px-4 py-2" disabled={busy}>{busy ? '...' : 'Calcular'}</button>
      </form>
      {err && <p className="mt-2 text-xs text-red-400">{err}</p>}
      {opts && <ul className="mt-3 space-y-1 text-sm">{opts.map((o) => (
        <li key={o.id} className="flex justify-between"><span>{o.company} {o.name !== o.company ? o.name : ''} <span className="text-xs text-mute">· até {o.days} dias úteis</span></span><b className={o.free ? 'text-gold' : ''}>{o.free ? 'Grátis' : brl(o.price)}</b></li>
      ))}</ul>}
    </div>
  );
}
