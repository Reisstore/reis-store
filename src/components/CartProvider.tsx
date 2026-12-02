'use client';
import { createContext, useContext, useEffect, useState } from 'react';

export type CartItem = { variantId: number; handle: string; name: string; size: string; price: number; image: string | null; qty: number };
type Ctx = {
  items: CartItem[];
  add: (i: CartItem) => void;
  setQty: (variantId: number, qty: number) => void;
  remove: (variantId: number) => void;
  clear: () => void;
  count: number;
  subtotal: number;
  open: boolean;
  setOpen: (v: boolean) => void;
};
const CartCtx = createContext<Ctx | null>(null);
const KEY = 'rs_cart_v1';

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    try { const s = localStorage.getItem(KEY); if (s) setItems(JSON.parse(s)); } catch {}
  }, []);
  const save = (next: CartItem[]) => { setItems(next); try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {} };
  const value: Ctx = {
    items,
    add: (i) => {
      const ex = items.find((x) => x.variantId === i.variantId);
      save(ex ? items.map((x) => (x.variantId === i.variantId ? { ...x, qty: x.qty + i.qty } : x)) : [...items, i]);
      setOpen(true);
    },
    setQty: (id, qty) => save(qty <= 0 ? items.filter((x) => x.variantId !== id) : items.map((x) => (x.variantId === id ? { ...x, qty } : x))),
    remove: (id) => save(items.filter((x) => x.variantId !== id)),
    clear: () => save([]),
    count: items.reduce((s, i) => s + i.qty, 0),
    subtotal: items.reduce((s, i) => s + i.qty * i.price, 0),
    open,
    setOpen,
  };
  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
}
export const useCart = () => {
  const c = useContext(CartCtx);
  if (!c) throw new Error('useCart fora do provider');
  return c;
};
