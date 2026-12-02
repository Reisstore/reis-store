export const SITE = {
  name: 'Reis Store',
  title: 'Reis Store | Tênis e Polos Casual de Luxo',
  description: 'Tênis e polos casual de luxo. 10% off no Pix ou em até 12x no cartão. Envio para todo o Brasil.',
  url: process.env.SITE_URL ?? 'https://reisstoremg.com',
  whatsapp: process.env.WHATSAPP ?? '5535997596844',
  instagram: 'https://instagram.com/reisstore.oficial_',
  adbar: [
    `⚡ ${process.env.PIX_DESCONTO ?? 10}% OFF NO PIX EM TODO O SITE`,
    `🚛 FRETE GRÁTIS ACIMA DE R$ ${Number(process.env.FRETE_GRATIS_MIN ?? 399.99).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`,
    '💳 PARCELE EM ATÉ 12X NO CARTÃO',
  ],
};
