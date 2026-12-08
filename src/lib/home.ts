// Conteúdo da home igual à loja antiga (Nuvemshop, tema Recife), na mesma ordem.
export const HERO = [
  { desktop: '/banners/slide-2.jpg', mobile: '/banners/slide-6.jpg', href: '/calcados/', alt: 'O detalhe que fala por você — ver tênis' },
  { desktop: '/banners/slide-1.jpg', mobile: '/banners/slide-5.jpg', href: '/camisetas-polo/', alt: 'Bem vestido, sem esforço — ver polos' },
  { desktop: '/banners/slide-3.jpg', mobile: '/banners/slide-4.jpg', href: '/produtos/', alt: 'Estilo que impõe respeito — comprar agora' },
];

export const SECTIONS: Record<string, { title: string; handles: string[] }> = {
  alta: { title: 'Em alta agora', handles: ['nike-dunk-sb-low-pro-panda', 'adidas-samba-og-off-caramelo', 'adidas-campus-00s-cinza', 'adidas-samba-og-preto-branco', 'adidas-spezial-verde', 'adidas-gazelle-marrom-couro', 'nike-air-force-af1-branco-preto', 'nike-dunk-low-jumbo-reverse-preto'] },
  polos: { title: 'Polos em destaque', handles: ['polo-aramis-branca', 'polo-aramis-azul-marinho', 'polo-colcci-verde', 'polo-aramis-marrom', 'polo-aramis-vinho', 'polo-colcci-marrom-claro', 'polo-aramis-bordo'] },
  luxo: { title: 'Casual de Luxo', handles: ['adidas-gazelle-branco-couro', 'reserva-r-elegance-preto-branco', 'lacoste-tclip-preto', 'lacoste-tclip-branco-marinho', 'sapatenis-hugo-boss-caramelo', 'sapatenis-hugo-boss-preto', 'sapatenis-hugo-boss-branco', 'adidas-spezial-verde', 'adidas-gazelle-marrom-couro', 'adidas-samba-og-off-caramelo'] },
  destaques: { title: 'Destaques da Reis', handles: ['adidas-samba-og-off-nude', 'camiseta-aramis-pima-jersey-preto', 'polo-aramis-off', 'camiseta-aramis-pima-jersey-bege', 'adidas-gazelle-cinza-couro', 'polo-colcci-marrom-escuro', 'camiseta-aramis-pima-jersey-branco', 'lacoste-tclip-branco-verde', 'camiseta-aramis-pima-confort-marrom', 'tenis-new-balance-9060-bege-caramelo-rnfe6', 'tenis-vans-hylane-bege-1aw5x', 'tenis-reserva-r-360-preto-branco-1ulkt'] },
  lancamentos: { title: 'Lançamentos', handles: ['tenis-new-balance-9060-off-white-xniet', 'tenis-new-balance-9060-preto-branco-1wedu', 'tenis-new-balance-530-bege-caramelo-1xmsw', 'tenis-vans-hylane-off-white-1e8gn', 'tenis-vans-hylane-vermelho-gelo-1rq60', 'tenis-vans-ultrarange-neo-bege-preto-1o89i', 'tenis-reserva-iate-caramelo-1ari3', 'tenis-reserva-r-360-off-marinho-laranja-thkz8'] },
};

export const CAT_BANNERS = [
  { img: '/banners/cat-1.webp', title: 'Camisetas Polo', path: 'camisetas-polo' },
  { img: '/banners/cat-2.webp', title: 'Camisetas Basicas', path: 'camisetas-basicas' },
  { img: '/banners/cat-3.webp', title: 'Calçados', path: 'calcados' },
  { img: '/banners/cat-4.webp', title: 'Seção Feminina', path: 'sessao-feminina' },
];

export const PROMO_BANNERS = [
  { img: '/banners/promo-1.jpg', href: 'https://chat.whatsapp.com/JOngyC15dZ0CiOkCsPyzXJ', alt: 'Grupo VIP Reis Store — entrar no grupo' },
  { img: '/banners/promo-2.jpg', href: '/calcados/', alt: 'Tênis em alta — ver calçados' },
];

export const INSTITUTIONAL = {
  kicker: 'POR QUE COMPRAR NA REIS STORE',
  title: 'Estilo de verdade, compra sem dor de cabeça',
  text: 'Pagamento protegido, envio para todo o Brasil, trocas em até 7 dias e atendimento humano no WhatsApp, da dúvida sobre tamanho até a entrega.',
  cta: 'FALAR NO WHATSAPP',
};

// Depoimentos que já estavam publicados na loja antiga.
export const TESTIMONIALS = [
  { name: 'Tiago', text: 'Deu sim, super certo, bem bacana! Obrigado pelo cuidado com o embrulho também.' },
  { name: 'Maurício', text: 'Testei sim! Achei top!!' },
  { name: 'Ailton', text: 'Deu sim, muito! Você é fera. Não é à toa que já estou no sétimo par.' },
];
