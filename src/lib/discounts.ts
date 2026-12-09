import { getSettings, n } from './settings';
import { nupayEnabled } from './pay/nupay';
/** Descontos por forma de pagamento (editáveis em Configurações). NuPay só conta se estiver conectado. */
export async function payDiscounts() {
  const s = await getSettings();
  const nupay = await nupayEnabled();
  return { pix: n(s.desconto_pix), nupay: nupay ? n(s.desconto_nupay) : 0, nupayOn: nupay };
}
export type PayDiscounts = Awaited<ReturnType<typeof payDiscounts>>;
