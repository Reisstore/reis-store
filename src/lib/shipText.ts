type O = { name: string; company: string; days: number; source?: string };
const d = (n: number) => `${n} dia${n === 1 ? '' : 's'} út${n === 1 ? 'il' : 'eis'}`;
export const shipTitle = (o: O) => (o.source === 'local' || o.source === 'retirada' ? o.name : `${o.company}${o.name && o.name !== o.company ? ` ${o.name}` : ''}`);
export function shipPrazo(o: O, afterPost = false) {
  if (o.source === 'local') return o.days === 0 ? 'Entrega no mesmo dia, após a confirmação do pagamento' : `Entregamos em até ${d(o.days)} após a confirmação do pagamento`;
  if (o.source === 'retirada') return o.days === 0 ? 'Pronto para retirar no mesmo dia, após a confirmação' : `Pronto para retirar em até ${d(o.days)} após a confirmação`;
  return `Chega em até ${d(o.days)}${afterPost ? ' após a postagem' : ''}`;
}
