'use client';
import { useState } from 'react';
import { useCart } from './CartProvider';
type V = { id: number; size: string; available: boolean };
export default function BuyBox({ product, variants, whatsapp }: { product: { handle: string; name: string; price: number; image: string | null }; variants: V[]; whatsapp: string }) {
  const { add } = useCart();
  const avail = variants.filter((v) => v.available);
  const [sel, setSel] = useState<number | null>(avail.length === 1 ? avail[0].id : null);
  const [err, setErr] = useState(false);
  const chosen = variants.find((v) => v.id === sel);
  const buy = () => {
    if (!chosen) { setErr(true); return; }
    add({ variantId: chosen.id, handle: product.handle, name: product.name, size: chosen.size, price: product.price, image: product.image, qty: 1 });
  };
  const wa = `https://wa.me/${whatsapp}?text=${encodeURIComponent(`Olá! Tenho interesse no ${product.name}${chosen ? ` tamanho ${chosen.size}` : ''}.`)}`;
  if (!avail.length) return <p className="mt-6 rounded-xl border border-line p-4 text-sm text-mute">Produto esgotado no momento. <a href={wa} className="text-gold underline">Avise-me pelo WhatsApp</a></p>;
  return (
    <div className="mt-6">
      <p className="label">Tamanho {chosen && <span className="text-cream">: {chosen.size}</span>}</p>
      <div className="flex flex-wrap gap-2">
        {variants.map((v) => (
          <button key={v.id} disabled={!v.available} onClick={() => { setSel(v.id); setErr(false); }}
            className={`min-w-12 rounded-lg border px-3 py-2.5 text-sm font-bold transition ${sel === v.id ? 'border-gold bg-gold text-ink' : 'border-line hover:border-gold'} ${!v.available ? 'cursor-not-allowed opacity-30 line-through' : ''}`}>
            {v.size}
          </button>
        ))}
      </div>
      {err && <p className="mt-2 text-xs font-bold text-red-400">Selecione um tamanho</p>}
      <button onClick={buy} className="btn-gold mt-5 w-full py-4 text-base">Adicionar à sacola</button>
      <a href={wa} target="_blank" rel="noopener" className="btn-ghost mt-3 w-full">Comprar pelo WhatsApp</a>
    </div>
  );
}
