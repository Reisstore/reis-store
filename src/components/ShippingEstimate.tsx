'use client';
import { useState } from 'react';
import { brl } from '@/lib/money';
import { Truck, Plus, Minus } from './icons';
import { saveCep } from './FreeShippingBar';
type Opt = { id: string; name: string; company: string; price: number; days: number; free: boolean; source?: string };
import { shipTitle, shipPrazo } from '@/lib/shipText';
export default function ShippingEstimate({ variantId }: { variantId: number | null }) {
  const [open, setOpen] = useState(false);
  const [cep, setCep] = useState('');
  const [opts, setOpts] = useState<Opt[] | null>(null);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  if (!variantId) return null;
  const calc = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true); setErr('');
    const r = await fetch('/api/frete/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ cep, items: [{ variantId, qty: 1 }] }) });
    const d = await r.json(); setBusy(false);
    if (!r.ok) { setErr(d.error); setOpts(null); } else { setOpts(d.options); saveCep(cep); }
  };
  return (
    <div className="mt-6 border-b border-line">
      <button onClick={() => setOpen(!open)} className="flex w-full items-center justify-between py-3 text-[15px]">
        <span className="flex items-center gap-3"><Truck /> Meios de envio</span>{open ? <Minus /> : <Plus />}
      </button>
      {open && (
        <div className="pb-5">
          <form onSubmit={calc} className="flex">
            <input value={cep} onChange={(e) => setCep(e.target.value.replace(/\D/g, '').slice(0, 8).replace(/(\d{5})(\d)/, '$1-$2'))} placeholder="Seu CEP" inputMode="numeric" className="input h-[42px] py-0" aria-label="CEP" />
            <button className="h-[42px] shrink-0 border border-l-0 border-black px-5 text-[13px] hover:bg-black hover:text-white" disabled={busy}>{busy ? '...' : 'Calcular'}</button>
          </form>
          <a href="https://buscacepinter.correios.com.br/app/endereco/index.php" target="_blank" rel="noopener" className="mt-2 inline-block text-[12px] underline">Não sei meu CEP</a>
          {err && <p className="mt-2 text-[12px] text-red-600">{err}</p>}
          {opts && <ul className="mt-3 divide-y divide-line border-y border-line text-[13px]">{opts.map((o) => (
            <li key={o.id} className="flex justify-between py-2.5"><span>{shipTitle(o)}{o.source === 'local' && <span className="ml-1.5 rounded-sm bg-black px-1.5 py-0.5 text-[10px] font-semibold uppercase text-white">⚡ Mais rápido</span>}<span className="block text-[12px] text-neutral-500">{shipPrazo(o)}</span></span><b className={`font-semibold ${o.free ? 'text-ok' : ''}`}>{o.free ? 'Grátis' : brl(o.price)}</b></li>
          ))}</ul>}
        </div>
      )}
    </div>
  );
}
