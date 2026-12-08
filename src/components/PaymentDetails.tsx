'use client';
import { useState } from 'react';
import { brl, parcelas, PIX_DESCONTO } from '@/lib/money';
import { CardIcon, Close } from './icons';
export default function PaymentDetails({ price }: { price: number }) {
  const [open, setOpen] = useState(false);
  const max = parcelas(price);
  return (
    <>
      <button onClick={() => setOpen(true)} className="mt-2 flex items-center gap-2 text-[14px] hover:opacity-70"><CardIcon /> Ver mais detalhes</button>
      {open && (
        <div className="fixed inset-0 z-50 grid place-items-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
          <div className="relative max-h-[85vh] w-full max-w-[480px] overflow-y-auto bg-white p-6">
            <div className="mb-5 flex items-center justify-between"><h3 className="text-[16px] font-semibold">Meios de pagamento</h3><button onClick={() => setOpen(false)} aria-label="Fechar"><Close /></button></div>
            <p className="text-[14px] font-semibold">Pix</p>
            <p className="mb-5 text-[13px]">{brl(price * (1 - PIX_DESCONTO / 100))} <span className="text-ok">({PIX_DESCONTO}% de desconto)</span></p>
            <p className="mb-2 text-[14px] font-semibold">Cartão de crédito</p>
            <table className="w-full text-[13px]"><tbody>
              {Array.from({ length: max }, (_, k) => k + 1).map((k) => (
                <tr key={k} className="border-b border-line"><td className="py-1.5">{k}x de {brl(price / k)}</td><td className="text-right text-neutral-500">sem juros</td></tr>
              ))}
            </tbody></table>
          </div>
        </div>
      )}
    </>
  );
}
