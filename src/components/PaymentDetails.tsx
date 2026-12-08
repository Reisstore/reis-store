'use client';
import { useState } from 'react';
import { brl, parcelas, withOff } from '@/lib/money';
import { usePay } from './PayProvider';
import { PixMark, NuMark, CardMark } from './PayIcons';
import { Close } from './icons';
// Bloco de formas de pagamento da página do produto + janela com a tabela de parcelas.
export default function PaymentDetails({ price }: { price: number }) {
  const pay = usePay();
  const [open, setOpen] = useState(false);
  const max = parcelas(price);
  return (
    <>
      <div className="mt-4 divide-y divide-line border border-line text-[13px]">
        {pay.pix > 0 && (
          <div className="flex items-center gap-3 px-3 py-2.5">
            <PixMark size={20} />
            <span className="flex-1"><b className="text-[15px] font-semibold">{brl(withOff(price, pay.pix))}</b> no Pix</span>
            <span className="rounded-sm bg-[#e7f6ec] px-1.5 py-0.5 text-[11px] font-semibold text-ok">{pay.pix}% OFF</span>
          </div>
        )}
        {pay.nupayOn && pay.nupay > 0 && (
          <div className="flex items-center gap-3 px-3 py-2.5">
            <NuMark size={20} />
            <span className="flex-1"><b className="font-semibold">{brl(withOff(price, pay.nupay))}</b> com NuPay<span className="block text-[11px] text-neutral-500">cartão Nubank em até 12x ou saldo, à vista ou parcelado</span></span>
            <span className="rounded-sm bg-[#f3e8fb] px-1.5 py-0.5 text-[11px] font-semibold text-[#820ad1]">{pay.nupay}% OFF</span>
          </div>
        )}
        <div className="flex items-center gap-3 px-3 py-2.5">
          <CardMark size={20} />
          <span className="flex-1">{max} x de <b className="font-semibold">{brl(price / max)}</b> sem juros no cartão</span>
        </div>
      </div>
      <button onClick={() => setOpen(true)} className="mt-2 text-[13px] underline hover:opacity-70">Ver todas as formas de pagamento</button>
      {open && (
        <div className="fixed inset-0 z-50 grid place-items-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
          <div className="relative max-h-[85vh] w-full max-w-[480px] overflow-y-auto bg-white p-6">
            <div className="mb-5 flex items-center justify-between"><h3 className="text-[16px] font-semibold">Formas de pagamento</h3><button onClick={() => setOpen(false)} aria-label="Fechar"><Close /></button></div>
            {pay.pix > 0 && <><p className="flex items-center gap-2 text-[14px] font-semibold"><PixMark /> Pix</p><p className="mb-5 mt-1 text-[13px]">{brl(withOff(price, pay.pix))} <span className="text-ok">({pay.pix}% de desconto)</span></p></>}
            {pay.nupayOn && pay.nupay > 0 && <><p className="flex items-center gap-2 text-[14px] font-semibold"><NuMark /> NuPay</p><p className="mb-5 mt-1 text-[13px]">{brl(withOff(price, pay.nupay))} <span className="text-[#820ad1]">({pay.nupay}% de desconto)</span>. Pague com o cartão de crédito Nubank (à vista ou parcelado) ou com o saldo da conta, aprovando no app do Nubank. O desconto vale em qualquer número de parcelas; as condições aparecem no app.</p></>}
            <p className="mb-2 flex items-center gap-2 text-[14px] font-semibold"><CardMark /> Cartão de crédito</p>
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
