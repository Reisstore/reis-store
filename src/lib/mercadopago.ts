// Integração com o Checkout Pro do Mercado Pago via REST (sem SDK).
const API = process.env.MP_API_URL ?? 'https://api.mercadopago.com'; // só troque para testes
const token = () => {
  const t = process.env.MP_ACCESS_TOKEN;
  if (!t) throw new Error('MP_ACCESS_TOKEN não configurado');
  return t;
};

export async function createPreference(opts: {
  code: string;
  items: { title: string; quantity: number; unit_price: number; picture_url?: string }[];
  shipping: number;
  payer: { name: string; email: string; phone: string; cpf: string };
  method: 'pix' | 'cartao';
  siteUrl: string;
}) {
  const items = opts.items.map((i) => ({ ...i, currency_id: 'BRL' }));
  if (opts.shipping > 0) items.push({ title: 'Frete', quantity: 1, unit_price: opts.shipping, currency_id: 'BRL' });
  const excluded =
    opts.method === 'pix'
      ? [{ id: 'credit_card' }, { id: 'debit_card' }, { id: 'ticket' }, { id: 'prepaid_card' }]
      : [{ id: 'bank_transfer' }, { id: 'ticket' }, { id: 'atm' }];
  const body = {
    external_reference: opts.code,
    items,
    payer: {
      name: opts.payer.name,
      email: opts.payer.email,
      identification: { type: 'CPF', number: opts.payer.cpf.replace(/\D/g, '') },
    },
    payment_methods: { excluded_payment_types: excluded, installments: 12 },
    back_urls: {
      success: `${opts.siteUrl}/pedido/${opts.code}/`,
      pending: `${opts.siteUrl}/pedido/${opts.code}/`,
      failure: `${opts.siteUrl}/pedido/${opts.code}/`,
    },
    auto_return: 'approved',
    notification_url: `${opts.siteUrl}/api/webhooks/mercadopago/`,
    statement_descriptor: 'REIS STORE',
  };
  const r = await fetch(`${API}/checkout/preferences`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token()}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!r.ok) throw new Error(`Mercado Pago: ${r.status} ${await r.text()}`);
  return (await r.json()) as { id: string; init_point: string };
}

export async function getPayment(id: string) {
  const r = await fetch(`${API}/v1/payments/${id}`, { headers: { Authorization: `Bearer ${token()}` } });
  if (!r.ok) throw new Error(`Mercado Pago: ${r.status}`);
  return (await r.json()) as { id: number; status: string; external_reference: string; transaction_amount: number };
}
