'use client';
import { useEffect, useState } from 'react';
import { brl } from '@/lib/money';
type Local = { city: string; near: boolean; freeMin: number; minOrder: number; eligible: boolean; missingFree: number; missingMin: number } | null;
type Z = { freeMin: number; localOn: boolean; localFreeMin: number; local: Local };
const KEY = 'rs_cep';
export const saveCep = (cep: string) => { try { localStorage.setItem(KEY, cep.replace(/\D/g, '')); window.dispatchEvent(new Event('rs-cep')); } catch {} };
const readCep = () => { try { return localStorage.getItem(KEY) ?? ''; } catch { return ''; } };

/** "Faltam R$ X para frete grátis" — usa o CEP do cliente (se já informado) para mostrar a regra da entrega própria. */
export default function FreeShippingBar({ subtotal: raw, cep: cepProp, compact }: { subtotal: number; cep?: string; compact?: boolean }) {
  const subtotal = Math.round(raw * 100) / 100;
  const [cep, setCep] = useState('');
  const [z, setZ] = useState<Z | null>(null);
  const [edit, setEdit] = useState('');
  useEffect(() => { const f = () => setCep(readCep()); f(); window.addEventListener('rs-cep', f); return () => window.removeEventListener('rs-cep', f); }, []);
  const useCep = (cepProp ?? '').replace(/\D/g, '').length === 8 ? cepProp!.replace(/\D/g, '') : cep;
  useEffect(() => {
    let on = true;
    fetch(`/api/frete/zona/?cep=${useCep}&subtotal=${subtotal}`).then((r) => r.json()).then((d) => on && setZ(d)).catch(() => {});
    return () => { on = false; };
  }, [useCep, subtotal]);
  if (!z || subtotal <= 0) return null;
  const L = z.local;
  let msg: React.ReactNode, pct = 100, done = false;
  if (L && !L.eligible) {
    msg = <>Entrega própria em <b>{L.city}</b> a partir de {brl(L.minOrder)}. Faltam <b className="text-black">{brl(L.missingMin)}</b></>;
    pct = (subtotal / L.minOrder) * 100;
  } else if (L && L.freeMin > 0) {
    if (L.missingFree > 0) { msg = <>Faltam <b className="text-black">{brl(L.missingFree)}</b> para <b>entrega GRÁTIS</b> em {L.city} 🛵</>; pct = (subtotal / L.freeMin) * 100; }
    else { msg = <b className="text-ok">✓ Entrega grátis em {L.city}!</b>; done = true; }
  } else if (z.freeMin > 0) {
    const f = Math.round((z.freeMin - subtotal) * 100) / 100;
    if (f > 0) { msg = <>Faltam <b className="text-black">{brl(f)}</b> para o <b>frete grátis</b></>; pct = (subtotal / z.freeMin) * 100; }
    else { msg = <b className="text-ok">✓ Você ganhou frete grátis!</b>; done = true; }
  } else return null;
  return (
    <div className={`text-[12px] ${compact ? '' : 'rounded-md bg-panel p-3'}`}>
      <p>{msg}</p>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line"><div className={`h-full rounded-full transition-all ${done ? 'bg-ok' : 'bg-accent'}`} style={{ width: `${Math.min(100, pct)}%` }} /></div>
      {!L && z.localOn && !cepProp && (
        <form className="mt-2 flex items-center gap-2 text-[11px] text-neutral-600" onSubmit={(e) => { e.preventDefault(); if (edit.replace(/\D/g, '').length === 8) saveCep(edit); }}>
          <span className="flex-1">{useCep ? 'Fora da área de entrega própria.' : <>Pouso Alegre e região: entrega <b>grátis</b> a partir de {brl(z.localFreeMin)}.</>}</span>
          {!useCep && <><input value={edit} onChange={(e) => setEdit(e.target.value.replace(/\D/g, '').slice(0, 8))} placeholder="Seu CEP" inputMode="numeric" className="w-[88px] border border-neutral-300 bg-white px-2 py-1" /><button className="border border-black px-2 py-1">OK</button></>}
        </form>
      )}
    </div>
  );
}
