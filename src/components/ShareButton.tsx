'use client';
import { Share } from './icons';
export default function ShareButton({ title }: { title: string }) {
  const go = async () => {
    const url = window.location.href;
    try { if (navigator.share) { await navigator.share({ title, url }); return; } } catch { return; }
    window.open(`https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`, '_blank');
  };
  return <button onClick={go} className="mt-6 flex items-center gap-2 text-[14px] underline"><Share /> Compartilhar</button>;
}
