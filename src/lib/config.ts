export const SITE = {
  name: 'Reis Store',
  title: 'Reis Store | Tênis e Polos Casual de Luxo',
  description: 'Tênis e polos casual de luxo. 10% off no Pix ou em até 12x no cartão. Envio para todo o Brasil.',
  url: process.env.SITE_URL ?? 'https://reisstoremg.com',
  whatsapp: process.env.WHATSAPP ?? '5535997596844',
  instagram: 'https://instagram.com/reisstore.oficial_',
  adbar: (freeMin: number) => [
    `⚡ ${process.env.PIX_DESCONTO ?? 10}% OFF NO PIX EM TODO O SITE`,
    ...(freeMin > 0 ? [`🚛 FRETE GRÁTIS ACIMA DE R$ ${freeMin.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`] : []),
    `💳 PARCELE EM ATÉ ${process.env.MAX_PARCELAS ?? 12}X NO CARTÃO`,
  ],
};
