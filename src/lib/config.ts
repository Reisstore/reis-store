export const SITE = {
  name: 'Reis Store',
  title: 'Reis Store | Tênis e Polos Casual de Luxo',
  description: 'Tênis e polos casual de luxo. 10% off no Pix ou em até 12x no cartão. Envio para todo o Brasil.',
  url: process.env.SITE_URL ?? 'https://reisstoremg.com',
  whatsapp: process.env.WHATSAPP ?? '5535997596844',
  phone: '(35)997596844',
  email: 'reisstoremg@gmail.com',
  instagram: 'https://instagram.com/reisstore.oficial_',
  facebook: 'https://www.facebook.com/profile.php?id=61581357827516',
  legal: 'Reis Store - 58602732000131',
  cnpj: '58.602.732/0001-31',
  adbar: (freeMin: number, pix: number, nupay: number) => [
    ...(pix > 0 ? [`⚡ ${pix}% OFF NO PIX EM TODO O SITE ⚡`] : []),
    ...(nupay > 0 ? [`💜 ${nupay}% OFF NO CARTÃO NUBANK VIA NUPAY, ATÉ PARCELADO 💜`] : []),
    ...(freeMin > 0 ? [`🚛 FRETE GRÁTIS A PARTIR DE R$${freeMin.toLocaleString('pt-BR', { minimumFractionDigits: 2 })} 🚛`] : []),
    `💳 PARCELE EM ATÉ ${process.env.MAX_PARCELAS ?? 12}X SEM JUROS 💳`,
  ],
};

// Menu principal igual ao da loja antiga (Nuvemshop / tema Recife).
// cat = caminho da categoria (submenu vem do banco); page = página institucional.
export type NavItem = { label: string; href: string; cat?: string; all?: boolean };
export const NAV: NavItem[] = [
  { label: 'INÍCIO', href: '/' },
  { label: 'CALÇADOS', href: '/calcados/', cat: 'calcados' },
  { label: 'POLOS', href: '/camisetas-polo/', cat: 'camisetas-polo' },
  { label: 'CAMISAS', href: '/camisas-sociais/', cat: 'camisas-sociais' },
  { label: 'BERMUDAS', href: '/bermudas/', cat: 'bermudas' },
  { label: 'CATEGORIAS', href: '/produtos/', all: true },
  { label: 'CONTATOS', href: '/contato/' },
  { label: 'TROCAS E DEVOLUÇÕES', href: '/trocas-e-devolucoes/' },
  { label: 'Guia de Tamanhos', href: '/guia-de-tamanhos/' },
  { label: 'Quem Somos', href: '/quem-somos/' },
  { label: 'Como Comprar', href: '/como-comprar/' },
  { label: 'Perguntas Frequentes', href: '/perguntas-frequentes/' },
  { label: 'Política de Privacidade', href: '/politica-de-privacidade/' },
];
