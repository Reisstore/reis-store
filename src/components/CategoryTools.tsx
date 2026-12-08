'use client';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { SortIcon, FilterIcon, Close } from './icons';

const SORTS = [['relevancia', 'Destaque'], ['novos', 'Mais novo ao mais antigo'], ['menor', 'Preço: Menor ao maior'], ['maior', 'Preço: Maior ao menor']];
const ORDER = ['PP', 'P', 'M', 'G', 'GG', 'XG', 'XGG', 'G1', 'G2', 'G3'];
const sortSizes = (a: string, b: string) => {
  const na = Number(a), nb = Number(b);
  if (!isNaN(na) && !isNaN(nb)) return na - nb;
  const ia = ORDER.indexOf(a), ib = ORDER.indexOf(b);
  return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || a.localeCompare(b);
};

export default function CategoryTools({ sizes, subs }: { sizes: string[]; subs: { name: string; path: string }[] }) {
  const router = useRouter(); const path = usePathname(); const sp = useSearchParams();
  const [panel, setPanel] = useState<'sort' | 'filter' | null>(null);
  const ordem = sp.get('ordem') ?? 'relevancia'; const tam = sp.get('tamanho') ?? '';
  const go = (k: string, v: string) => { const q = new URLSearchParams(sp.toString()); v ? q.set(k, v) : q.delete(k); setPanel(null); router.push(`${path}${q.size ? `?${q}` : ''}`); };
  return (
    <>
      <div className="flex items-center gap-6 text-[14px]">
        <button onClick={() => setPanel(panel === 'sort' ? null : 'sort')} className="flex items-center gap-2"><SortIcon /> Ordenar</button>
        <button onClick={() => setPanel('filter')} className="flex items-center gap-2"><FilterIcon /> Filtrar{tam && <span className="ml-1 rounded-full bg-black px-2 text-[11px] text-white">1</span>}</button>
      </div>
      {panel === 'sort' && (
        <div className="absolute z-30 mt-2 w-64 border border-line bg-white py-2 shadow-lg">
          {SORTS.map(([v, l]) => <button key={v} onClick={() => go('ordem', v === 'relevancia' ? '' : v)} className={`block w-full px-4 py-2 text-left text-[13px] hover:bg-panel ${ordem === v ? 'font-semibold' : ''}`}>{l}</button>)}
        </div>
      )}
      {panel === 'filter' && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/50" onClick={() => setPanel(null)} />
          <aside className="absolute right-0 top-0 h-full w-[90%] max-w-[380px] overflow-y-auto bg-white p-6">
            <div className="mb-6 flex items-center justify-between"><span className="font-exa text-[16px] font-semibold">Filtrar</span><button onClick={() => setPanel(null)} aria-label="Fechar"><Close /></button></div>
            {subs.length > 0 && (
              <div className="mb-8">
                <p className="mb-3 text-[14px] font-semibold">Categorias</p>
                {subs.map((s) => <Link key={s.path} href={`/${s.path}/`} onClick={() => setPanel(null)} className="block py-1.5 text-[13px] hover:opacity-60">{s.name}</Link>)}
              </div>
            )}
            {sizes.length > 0 && (
              <div>
                <p className="mb-3 text-[14px] font-semibold">Tamanho</p>
                <div className="flex flex-wrap gap-2">
                  {[...sizes].sort(sortSizes).map((s) => <button key={s} onClick={() => go('tamanho', tam === s ? '' : s)} className={`min-w-[40px] border px-2.5 py-1.5 text-[13px] ${tam === s ? 'border-black bg-black text-white' : 'border-neutral-400 hover:border-black'}`}>{s}</button>)}
                </div>
              </div>
            )}
            {tam && <button onClick={() => go('tamanho', '')} className="mt-8 text-[13px] underline">Limpar filtro</button>}
          </aside>
        </div>
      )}
    </>
  );
}
