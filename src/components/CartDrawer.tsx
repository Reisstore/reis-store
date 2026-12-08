'use client';
import Link from 'next/link';
import { useCart } from './CartProvider';
import { brl, withOff } from '@/lib/money';
import { usePay } from './PayProvider';

export default function CartDrawer({ freeMin }: { freeMin: number }) {
  const pay = usePay();
  const { items, open, setOpen, setQty, remove, subtotal } = useCart();
  const falta = Math.max(0, freeMin - subtotal);
  return (
    <div className={`fixed inset-0 z-50 ${open ? '' : 'pointer-events-none'}`} aria-hidden={!open}>
      <div onClick={() => setOpen(false)} className={`absolute inset-0 bg-black/60 transition-opacity ${open ? 'opacity-100' : 'opacity-0'}`} />
      <aside className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-ink shadow-2xl transition-transform ${open ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="text-sm font-extrabold uppercase tracking-widest">Sua sacola</h2>
          <button onClick={() => setOpen(false)} className="text-2xl leading-none text-mute hover:text-cream" aria-label="Fechar">×</button>
        </div>
        {items.length > 0 && (
          <div className="border-b border-line px-5 py-3 text-xs">
            {falta > 0 ? <>Faltam <b className="text-gold">{brl(falta)}</b> para o <b>frete grátis</b></> : <b className="text-gold">✓ Você ganhou frete grátis!</b>}
            <div className="mt-2 h-1 rounded bg-line"><div className="h-1 rounded bg-gold" style={{ width: `${Math.min(100, (subtotal / freeMin) * 100)}%` }} /></div>
          </div>
        )}
        <div className="flex-1 overflow-y-auto px-5">
          {items.length === 0 && <p className="py-16 text-center text-sm text-mute">Sua sacola está vazia.</p>}
          {items.map((i) => (
            <div key={i.variantId} className="flex gap-3 border-b border-line py-4">
              {i.image && <img src={i.image} alt="" className="h-20 w-20 rounded-lg bg-panel object-cover" />}
              <div className="flex-1">
                <Link href={`/produtos/${i.handle}/`} onClick={() => setOpen(false)} className="line-clamp-2 text-sm font-semibold">{i.name}</Link>
                <p className="text-xs text-mute">Tamanho: {i.size}</p>
                <div className="mt-2 flex items-center justify-between">
                  <div className="flex items-center rounded-full border border-line">
                    <button className="px-3 py-1" onClick={() => setQty(i.variantId, i.qty - 1)}>−</button>
                    <span className="w-6 text-center text-sm">{i.qty}</span>
                    <button className="px-3 py-1" onClick={() => setQty(i.variantId, i.qty + 1)}>+</button>
                  </div>
                  <span className="text-sm font-bold">{brl(i.price * i.qty)}</span>
                </div>
                <button onClick={() => remove(i.variantId)} className="mt-1 text-xs text-mute underline">remover</button>
              </div>
            </div>
          ))}
        </div>
        {items.length > 0 && (
          <div className="border-t border-line p-5">
            <div className="flex justify-between text-sm"><span>Subtotal</span><b>{brl(subtotal)}</b></div>
            {pay.pix > 0 && <div className="flex justify-between text-xs text-ok"><span>No Pix ({pay.pix}% OFF)</span><b>{brl(withOff(subtotal, pay.pix))}</b></div>}
            {pay.nupay > 0 && <div className="flex justify-between text-xs text-[#820ad1]"><span>Com NuPay ({pay.nupay}% OFF)</span><b>{brl(withOff(subtotal, pay.nupay))}</b></div>}
            <div className="mb-4" />
            <Link href="/checkout/" onClick={() => setOpen(false)} className="btn-gold w-full">Finalizar compra</Link>
          </div>
        )}
      </aside>
    </div>
  );
}
