// Pix "estático com valor" (BR Code do Banco Central) gerado a partir de uma chave Pix comum (ex.: Nubank PJ).
// Não usa API do banco: custo zero. A confirmação do pagamento é manual (painel → pedido → "pago").
function tlv(id: string, value: string) {
  return id + String(value.length).padStart(2, '0') + value;
}
function crc16(payload: string) {
  let crc = 0xffff;
  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) crc = crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1;
    crc &= 0xffff;
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}
const ascii = (s: string, max: number) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z0-9 .\-]/g, '').trim().slice(0, max).toUpperCase();

export type KeyType = 'cpf' | 'cnpj' | 'email' | 'telefone' | 'aleatoria';
export function normalizeKey(key: string, type: KeyType) {
  const k = key.trim();
  const d = k.replace(/\D/g, '');
  if (type === 'email' || type === 'aleatoria') return k.toLowerCase();
  if (type === 'telefone') return '+' + (d.startsWith('55') && d.length >= 12 ? d : '55' + d);
  return d; // cpf / cnpj: só números
}

export function buildPixCode(o: { key: string; keyType: KeyType; name: string; city: string; amount: number; txid: string; description?: string }) {
  const gui = tlv('00', 'br.gov.bcb.pix') + tlv('01', normalizeKey(o.key, o.keyType)) + (o.description ? tlv('02', ascii(o.description, 40)) : '');
  const txid = ascii(o.txid, 25).replace(/[^A-Z0-9]/g, '') || '***';
  const payload =
    tlv('00', '01') +
    tlv('26', gui) +
    tlv('52', '0000') +
    tlv('53', '986') +
    tlv('54', o.amount.toFixed(2)) +
    tlv('58', 'BR') +
    tlv('59', ascii(o.name, 25) || 'RECEBEDOR') +
    tlv('60', ascii(o.city, 15) || 'BRASIL') +
    tlv('62', tlv('05', txid)) +
    '6304';
  return payload + crc16(payload);
}
