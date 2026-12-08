'use client';
import { useCart } from './CartProvider';
import { CartIcon } from './icons';
export default function CartButton() {
  const { count, setOpen } = useCart();
  return (
    <button onClick={() => setOpen(true)} className="relative p-1.5" aria-label="Abrir carrinho">
      <CartIcon size={26} />
      <span className="absolute -right-1 -top-1 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-badge px-1 text-[10px] font-semibold text-white">{count}</span>
    </button>
  );
}
