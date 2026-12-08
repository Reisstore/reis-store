'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useCart } from './CartProvider';
import { Check, Minus, Plus } from './icons';
type V = { id: number; size: string; available: boolean; stock: number | null };
export default function BuyBox({ product, variants, whatsapp }: { product: { handle: string; name: string; price: number; image: string | null }; variants: V[]; whatsapp: string }) {
  const { add } = useCart();
  const avail = variants.filter((v) => v.available);
  const [sel, setSel] = useState<number | null>(avail[0]?.id ?? null);
  const [qty, setQty] = useState(1);
  const chosen = variants.find((v) => v.id === sel);
  const max = chosen?.stock ?? 99;
  const buy = () => { if (chosen) add({ variantId: chosen.id, handle: product.handle, name: product.name, size: chosen.size, price: product.price, image: product.image, qty }); };
  const wa = `https://wa.me/${whatsapp}?text=${encodeURIComponent(`Olá! Tenho interesse no ${product.name}${chosen ? ` tamanho ${chosen.size}` : ''}.`)}`;
  if (!avail.length) return (
    <div className="mt-6">
      <button disabled className="w-full bg-neutral-300 py-3 text-[15px] text-neutral-600">Sem estoque</button>
      <a href={wa} target="_blank" rel="noopener" className="mt-3 block text-center text-[13px] underline">Avise-me pelo WhatsApp quando chegar</a>
    </div>
  );
  return (
    <div className="mt-7">
      <p className="text-[14px]">Tamanho: <b className="font-semibold">{chosen?.size}</b></p>
      <div className="mt-2.5 flex flex-wrap gap-2">
        {variants.map((v) => (
          <button key={v.id} disabled={!v.available} onClick={() => { setSel(v.id); setQty(1); }}
            className={`min-w-[33px] border px-2 py-[5px] text-[13px] transition ${sel === v.id ? 'border-black bg-[#ececec] font-medium' : 'border-neutral-400 hover:border-black'} ${!v.available ? 'cursor-not-allowed text-neutral-400 line-through opacity-60' : ''}`}>
            {v.size}
          </button>
        ))}
      </div>
      <Link href="/guia-de-tamanhos/" className="mt-6 inline-block text-[14px] underline">Guia de medidas</Link>
      <div className="mt-8 flex">
        <div className="flex h-[46px] items-center border border-black">
          <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-4" aria-label="Diminuir"><Minus /></button>
          <span className="w-6 text-center text-[14px]">{qty}</span>
          <button onClick={() => setQty((q) => Math.min(max, q + 1))} className="px-4" aria-label="Aumentar"><Plus /></button>
        </div>
        <button onClick={buy} className="h-[46px] flex-1 bg-black text-[15px] text-white hover:bg-neutral-800">Comprar</button>
      </div>
      <div className="mt-4 flex items-center gap-4 text-[13px]">
        {chosen?.stock != null && <span className="w-[100px] shrink-0 text-center">{chosen.stock} em estoque</span>}
        <ul className="space-y-1 text-[12px]">
          <li className="flex items-center gap-1.5"><Check size={12} /> Troca fácil em até 7 dias</li>
          <li className="flex items-center gap-1.5"><Check size={12} /> Pagamento seguro</li>
          <li className="flex items-center gap-1.5"><Check size={12} /> Parcele em até 12x no cartão</li>
        </ul>
      </div>
    </div>
  );
}
