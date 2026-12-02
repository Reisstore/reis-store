export const brl = (v: number | string | { toString(): string }) =>
  Number(v.toString()).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
export const num = (v: any) => Number(v?.toString?.() ?? v ?? 0);
export const PIX_DESCONTO = Number(process.env.PIX_DESCONTO ?? 10);
export const pixPrice = (v: number) => Math.round(v * (1 - PIX_DESCONTO / 100) * 100) / 100;
export const installment = (v: number, n = 12) => v / n;
