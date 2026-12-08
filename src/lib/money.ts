export const brl = (v: number | string | { toString(): string }) =>
  Number(v.toString()).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }).replace(/\s/g, '');
export const num = (v: any) => Number(v?.toString?.() ?? v ?? 0);
export const PIX_DESCONTO = Number(process.env.PIX_DESCONTO ?? 10);
export const pixPrice = (v: number) => Math.round(v * (1 - PIX_DESCONTO / 100) * 100) / 100;
export const installment = (v: number, n = 12) => v / n;
// Igual à Nuvemshop: maior nº de parcelas (até 12) com parcela mínima de R$ 20.
export const MAX_PARCELAS = Number(process.env.MAX_PARCELAS ?? 12);
export const parcelas = (v: number) => Math.max(1, Math.min(MAX_PARCELAS, Math.floor(v / 20)));
export const parcelaTxt = (v: number) => { const k = parcelas(v); return `${k} x de ${brl(v / k)} sem juros`; };
