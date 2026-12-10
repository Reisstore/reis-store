import { db } from './db';

/** Configurações editáveis no painel (/admin/configuracoes). O .env só dá o valor inicial. */
export const DEFAULTS = {
  origem_cep: process.env.ORIGEM_CEP ?? '', // CEP de onde a loja posta (estoque próprio)
  origem_drop_cep: process.env.ORIGEM_DROP_CEP ?? '', // CEP do fornecedor (produtos drop)
  frete_servicos: process.env.FRETE_SERVICOS ?? '1,2,3,17', // SuperFrete: 1 PAC, 2 SEDEX, 3 Jadlog, 17 Mini Envios, 33 J&T
  frete_gratis_min: process.env.FRETE_GRATIS_MIN ?? '399.99',
  frete_prazo_extra: process.env.FRETE_PRAZO_EXTRA ?? '2', // dias de manuseio somados ao prazo da transportadora
  frete_drop_prazo_extra: process.env.FRETE_DROP_PRAZO_EXTRA ?? '4',
  gateway_pix: process.env.PIX_GATEWAY ?? 'auto', // auto | sicoob | mercadopago | infinitepay
  gateway_cartao: 'auto', // auto | mercadopago | infinitepay
  superfrete_token: '', // token da API do SuperFrete (secreto: nunca é mostrado de volta no painel)
  nupay_key: '', // Merchant Key da NuPay (secreto)
  nupay_token: '', // Merchant Token da NuPay (secreto)
  nupay_sandbox: '',
  nupay_ativo: '', // '1' = mostrar NuPay no site (oculto por padrão) // '1' = ambiente de testes da NuPay
  desconto_pix: '15', // % de desconto no Pix
  desconto_nupay: '5', // % de desconto pagando com NuPay (qualquer nº de parcelas)
  infinitepay_handle: process.env.INFINITEPAY_HANDLE ?? '', // InfiniteTag, sem o $
  nubank_chave: '', // chave Pix do Nubank (Pix direto, confirmação manual)
  nubank_tipo: 'cnpj', // cpf | cnpj | email | telefone | aleatoria
  nubank_nome: 'REIS STORE', // nome do recebedor (até 25 letras)
  nubank_cidade: '', // cidade do recebedor
  pix_razao_social: '', // nome exato que aparece no app do banco ao pagar (razão social), mostrado ao cliente para conferir
  peso_calcado: '1.0', dims_calcado: '13x22x33', // kg | AxLxC em cm (caixa de tênis)
  peso_roupa: '0.3', dims_roupa: '4x25x30',
  entrega_local_ativa: '', // '1' = entrega própria nas cidades até 50 km de Congonhal (lib/localZones.ts)
  entrega_local_ceps: '', // CEPs extras (tratados como "perto"): faixa 37584000-37584999 ou início do CEP
  entrega_local_nome: 'Entrega própria Reis Store',
  entrega_local_raio: '20', // km: até aqui é "perto"
  entrega_local_origem: '', // "lat,lon" do ponto de saída das entregas (vazio = centro de Congonhal)
  entrega_local_preco_km: '1', // R$ por km de distância da loja (Congonhal)
  entrega_local_prazo: '3', // entregamos em até X dias úteis
  entrega_local_gratis_min: '249.90', // entrega própria grátis a partir deste subtotal
  entrega_local_min_longe: '199.90', // pedido mínimo para entrega própria acima do raio "perto"
  retirada_ativa: '', // '1' = oferecer "retirar pessoalmente"
  retirada_endereco: '', // onde retirar (aparece para o cliente)
  retirada_prazo: '1',
  gmc_marcas_fora: 'Nike, Adidas', // marcas que NÃO entram no feed do Google Shopping (separadas por vírgula)
  gmc_verificacao: '', // código da meta tag google-site-verification (Merchant Center / Search Console)
  frete_fixo_sudeste: process.env.FRETE_SUDESTE ?? '17.90', // usado se o SuperFrete falhar
  frete_fixo_sul: process.env.FRETE_SUL ?? '19.90',
  frete_fixo_centro_oeste: process.env.FRETE_CENTRO_OESTE ?? '19.90',
  frete_fixo_nordeste: process.env.FRETE_NORDESTE ?? '22.90',
  frete_fixo_norte: process.env.FRETE_NORTE ?? '24.90',
};
export type SettingKey = keyof typeof DEFAULTS;

let cache: { at: number; data: Record<string, string> } | null = null;
export async function getSettings(): Promise<Record<SettingKey, string>> {
  if (cache && Date.now() - cache.at < 30_000) return cache.data as any;
  const rows = await db.setting.findMany();
  const data: Record<string, string> = { ...DEFAULTS };
  for (const r of rows) data[r.key] = r.value;
  cache = { at: Date.now(), data };
  return data as any;
}
export async function saveSettings(values: Partial<Record<SettingKey, string>>) {
  for (const [key, value] of Object.entries(values)) {
    if (!(key in DEFAULTS) || value === undefined) continue;
    await db.setting.upsert({ where: { key }, update: { value }, create: { key, value } });
  }
  cache = null;
}
export const n = (v: string) => Number(String(v).replace(',', '.')) || 0;
