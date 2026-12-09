'use client';
import { useEffect, useState } from 'react';
export default function CookieNotice() {
  const [show, setShow] = useState(false);
  useEffect(() => { try { setShow(!localStorage.getItem('rs_cookies')); } catch { setShow(false); } }, []);
  if (!show) return null;
  const ok = () => { try { localStorage.setItem('rs_cookies', '1'); } catch {} setShow(false); };
  return (
    <div className="fixed bottom-4 left-20 right-4 z-40 ml-auto max-w-[400px] bg-white p-3 text-[11px] leading-snug text-black shadow-[0_2px_12px_rgba(0,0,0,.25)] md:left-auto">
      Ao navegar por este site <b>você aceita o uso de cookies</b> para agilizar a sua experiência de compra. <button onClick={ok} className="ml-1 underline">Entendi</button>
    </div>
  );
}
