'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
export default function PixBox({ code, qr, orderCode, expiresAt, manual, whatsapp, total }: { code: string; qr: string | null; orderCode: string; expiresAt: string | null; manual?: boolean; whatsapp?: string; total?: string }) {
  const router = useRouter();
  const [copied, setCopied] = useState(false);
  const [left, setLeft] = useState('');
  useEffect(() => {
    // confere o pagamento a cada 5s; quando aprovar, recarrega a página com o status "pago"
    const t = setInterval(async () => {
      const r = await fetch(`/api/pedido/${orderCode}/`, { cache: 'no-store' }).then((x) => x.json()).catch(() => null);
      if (r && r.status !== 'pendente') { clearInterval(t); router.refresh(); }
    }, 5000);
    return () => clearInterval(t);
  }, [orderCode, router]);
  useEffect(() => {
    if (!expiresAt) return;
    const tick = () => { const s = Math.max(0, Math.floor((new Date(expiresAt).getTime() - Date.now()) / 1000)); setLeft(`${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`); };
    tick(); const t = setInterval(tick, 1000); return () => clearInterval(t);
  }, [expiresAt]);
  const copy = async () => { try { await navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 2500); } catch {} };
  return (
    <div className="mt-6 rounded-2xl border-2 border-gold p-5 text-center">
      <p className="text-sm font-bold uppercase tracking-widest text-gold">Pague com Pix</p>
      {qr && <img src={qr} alt="QR Code Pix" className="mx-auto mt-4 h-60 w-60 rounded-xl bg-white p-2" />}
      <p className="mt-4 text-xs text-mute">Ou copie o código e cole no app do seu banco (Pix Copia e Cola):</p>
      <p className="mt-2 break-all rounded-lg bg-panel p-3 text-left font-mono text-[11px] text-mute">{code}</p>
      <button onClick={copy} className="btn-gold mt-3 w-full">{copied ? 'Código copiado ✓' : 'Copiar código Pix'}</button>
      {manual ? (
        <>
          <a href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(`Olá! Paguei o Pix do pedido ${orderCode}${total ? ` (${total})` : ''}. Segue o comprovante:`)}`} target="_blank" rel="noopener" className="btn-ghost mt-3 w-full">Enviar comprovante no WhatsApp</a>
          <p className="mt-3 text-xs text-mute">Depois de pagar, envie o comprovante. Assim que conferirmos, seu pedido entra em separação.</p>
        </>
      ) : (
        <p className="mt-3 flex items-center justify-center gap-2 text-xs text-mute"><span className="h-2 w-2 animate-pulse rounded-full bg-gold" /> Aguardando pagamento{left && ` · expira em ${left}`}. A confirmação é automática.</p>
      )}
    </div>
  );
}
