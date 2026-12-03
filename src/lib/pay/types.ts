export type PixCharge = { gateway: string; txid: string; code: string; qr?: string; expiresAt: Date };
export type PixStatus = 'pago' | 'pendente' | 'cancelado';
export type Payer = { name: string; email: string; cpf: string; phone: string };
