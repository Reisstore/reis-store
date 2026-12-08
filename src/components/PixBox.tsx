'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { PixMark } from './PayIcons';
type P = { code: string; qr: string | null; orderCode: string; expiresAt: string | null; manual?: boolean; whatsapp?: string; total?: string; receiver?: string; doc?: string; legalName?: boolean };
export default function PixBox({ code, qr, orderCode, expiresAt, manual, whatsapp, total, receiver, doc, legalName }: P) {
  const router = useRouter();
  const [copied, setCopied] = useState(false);
  const [left, setLeft] = useState('');
  useEffect(() => {
    // confere o pagamento a cada 5s (manual: a cada 15s, para atualizar quando a loja confirmar)
    const t = setInterval(async () => {
      const r = await fetch(`/api/pedido/${orderCode}/`, { cache: 'no-store' }).then((x) => x.json()).catch(() => null);
      if (r && r.status !== 'pendente') { clearInterval(t); router.refresh(); }
    }, manual ? 15000 : 5000);
    return () => clearInterval(t);
  }, [orderCode, router, manual]);
  useEffect(() => {
    if (!expiresAt) return;
    const tick = () => { const s = Math.max(0, Math.floor((new Date(expiresAt).getTime() - Date.now()) / 1000)); setLeft(`${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`); };
    tick(); const t = setInterval(tick, 1000); return () => clearInterval(t);
  }, [expiresAt]);
  const copy = async () => { try { await navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 2500); } catch {} };
  return (
    <div className="mt-6 overflow-hidden rounded-xl border border-line">
      <div className="flex items-center justify-between gap-3 bg-panel px-5 py-4">
        <span className="flex items-center gap-2 text-[15px] font-semibold"><PixMark size={22} /> Pagamento via Pix</span>
        {total && <span className="text-[20px] font-semibold">{total}</span>}
      </div>
      <div className="grid gap-6 p-5 md:grid-cols-[240px_1fr]">
        <div className="text-center">
          {qr && <img src={qr} alt="QR Code Pix" className="mx-auto h-56 w-56 rounded-lg border border-line bg-white p-2" />}
          {!manual && left && <p className="mt-2 text-xs text-mute">O código expira em {left}</p>}
        </div>
        <div className="text-[13px]">
          <ol className="space-y-2">
            <li className="flex gap-2"><b className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-black text-[11px] text-white">1</b> <span>Abra o app do seu banco e escolha <b>Pix</b>.</span></li>
            <li className="flex gap-2"><b className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-black text-[11px] text-white">2</b> <span>Escaneie o QR Code ou use o <b>Pix Copia e Cola</b>.</span></li>
            <li className="flex gap-2"><b className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-black text-[11px] text-white">3</b> <span>Confira os dados e confirme o pagamento.</span></li>
          </ol>
          {(receiver || doc) && (
            <div className="mt-4 rounded-lg border border-[#cdebd8] bg-[#f1faf4] p-3">
              <p className="text-[12px] text-neutral-600">Confira no app do banco, antes de pagar:</p>
              {receiver && <p>Recebedor: <b>{receiver}</b></p>}
              {legalName && <p className="mt-1 text-[12px] text-neutral-600">Esse é o nome registrado da empresa (razão social) da <b>Reis Store</b>. É normal o banco mostrar ele em vez do nome da loja.</p>}
              {doc && <p>CNPJ: <b>{doc}</b></p>}
              {total && <p>Valor: <b>{total}</b></p>}
            </div>
          )}
          <p className="mt-4 text-[12px] text-mute">Pix Copia e Cola:</p>
          <p className="mt-1 max-h-20 overflow-y-auto break-all rounded-md bg-panel p-2.5 font-mono text-[11px] text-neutral-600">{code}</p>
          <button onClick={copy} className="btn-gold mt-3 w-full">{copied ? 'Código copiado ✓' : 'Copiar código Pix'}</button>
        </div>
      </div>
      <div className="border-t border-line bg-panel px-5 py-4 text-[13px]">
        {manual ? (
          <>
            <p className="flex items-start gap-2"><span className="mt-1 h-2 w-2 shrink-0 animate-pulse rounded-full bg-accent" /> Depois do pagamento, nossa equipe confere o Pix e confirma seu pedido. Esta página atualiza sozinha quando o pagamento for confirmado.</p>
            <a href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(`Olá! Paguei o Pix do pedido ${orderCode}${total ? ` (${total})` : ''}. Segue o comprovante:`)}`} target="_blank" rel="noopener" className="btn-ghost mt-3 w-full bg-white">Já paguei · enviar comprovante para agilizar</a>
          </>
        ) : (
          <p className="flex items-center gap-2"><span className="h-2 w-2 animate-pulse rounded-full bg-accent" /> Aguardando o pagamento. A confirmação é automática, não feche esta página.</p>
        )}
      </div>
    </div>
  );
}
