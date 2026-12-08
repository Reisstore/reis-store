'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { NuMark } from './PayIcons';
// Pedido NuPay pendente: confere o status de tempos em tempos e deixa o cliente abrir o app de novo.
export default function NupayRetry({ orderCode, total, cancelled }: { orderCode: string; total: string; cancelled: boolean }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  useEffect(() => {
    const t = setInterval(async () => {
      const r = await fetch(`/api/pedido/${orderCode}/`, { cache: 'no-store' }).then((x) => x.json()).catch(() => null);
      if (r && r.status !== 'pendente') { clearInterval(t); router.refresh(); }
    }, 6000);
    return () => clearInterval(t);
  }, [orderCode, router]);
  const go = async () => {
    setBusy(true); setErr('');
    const r = await fetch(`/api/pedido/${orderCode}/nupay/`, { method: 'POST' });
    const d = await r.json().catch(() => ({}));
    if (d.url) window.location.href = d.url; else { setErr(d.error ?? 'Tente novamente.'); setBusy(false); }
  };
  return (
    <div className="mt-6 overflow-hidden rounded-xl border border-line">
      <div className="flex items-center justify-between gap-3 bg-panel px-5 py-4">
        <span className="flex items-center gap-2 text-[15px] font-semibold"><NuMark size={22} /> Pagamento com NuPay</span>
        <span className="text-[20px] font-semibold">{total}</span>
      </div>
      <div className="p-5 text-[13px]">
        <p>{cancelled ? 'O pagamento não foi concluído no app do Nubank. Você pode tentar de novo agora:' : 'Conclua o pagamento no app do Nubank. Se você já aprovou, esta página atualiza sozinha em instantes.'}</p>
        <button onClick={go} disabled={busy} className="mt-4 w-full bg-[#820ad1] py-3 text-[14px] font-medium text-white hover:bg-[#6c08ae] disabled:opacity-60">{busy ? 'Abrindo…' : 'Abrir o app do Nubank para pagar'}</button>
        {err && <p className="mt-2 text-red-600">{err}</p>}
      </div>
    </div>
  );
}
