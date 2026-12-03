// Pix Sicoob — API Pix padrão do Banco Central (cob), autenticação OAuth2 + certificado digital (mTLS).
// Requer: SICOOB_CLIENT_ID, SICOOB_PIX_CHAVE e o certificado .pfx (SICOOB_CERT_PFX_BASE64 + SICOOB_CERT_SENHA).
// Funciona também com outros bancos que seguem a API Pix do BACEN, trocando SICOOB_AUTH_URL / SICOOB_API_URL.
import https from 'node:https';
import crypto from 'node:crypto';
import type { Payer, PixCharge, PixStatus } from './types';

const AUTH = process.env.SICOOB_AUTH_URL ?? 'https://auth.sicoob.com.br/auth/realms/cooperado/protocol/openid-connect/token';
const API = process.env.SICOOB_API_URL ?? 'https://api.sicoob.com.br/pix/api/v2';
export const sicoobEnabled = () => !!(process.env.SICOOB_CLIENT_ID && process.env.SICOOB_PIX_CHAVE && process.env.SICOOB_CERT_PFX_BASE64);

let agent: https.Agent | null = null;
const getAgent = () =>
  (agent ??= new https.Agent({ pfx: Buffer.from(process.env.SICOOB_CERT_PFX_BASE64!, 'base64'), passphrase: process.env.SICOOB_CERT_SENHA ?? '', keepAlive: true }));

function req(method: string, url: string, headers: Record<string, string>, body?: string): Promise<{ status: number; json: any }> {
  return new Promise((resolve, reject) => {
    const r = https.request(url, { method, headers, agent: getAgent(), timeout: 15000 }, (res) => {
      let data = '';
      res.on('data', (c) => (data += c));
      res.on('end', () => { try { resolve({ status: res.statusCode ?? 0, json: data ? JSON.parse(data) : {} }); } catch { resolve({ status: res.statusCode ?? 0, json: { raw: data } }); } });
    });
    r.on('error', reject); r.on('timeout', () => r.destroy(new Error('timeout Sicoob')));
    if (body) r.write(body);
    r.end();
  });
}

let token: { value: string; exp: number } | null = null;
async function auth() {
  if (token && token.exp > Date.now() + 30_000) return token.value;
  const body = new URLSearchParams({ grant_type: 'client_credentials', client_id: process.env.SICOOB_CLIENT_ID!, scope: 'cob.write cob.read pix.read webhook.read webhook.write' }).toString();
  const r = await req('POST', AUTH, { 'Content-Type': 'application/x-www-form-urlencoded', 'Content-Length': String(Buffer.byteLength(body)) }, body);
  if (r.status !== 200) throw new Error(`Sicoob auth ${r.status}: ${JSON.stringify(r.json).slice(0, 200)}`);
  token = { value: r.json.access_token, exp: Date.now() + (r.json.expires_in ?? 300) * 1000 };
  return token.value;
}
const api = async (method: string, path: string, body?: object) => {
  const b = body ? JSON.stringify(body) : undefined;
  const h: Record<string, string> = { Authorization: `Bearer ${await auth()}`, client_id: process.env.SICOOB_CLIENT_ID!, 'Content-Type': 'application/json' };
  if (b) h['Content-Length'] = String(Buffer.byteLength(b));
  return req(method, API + path, h, b);
};

export async function sicoobPix(code: string, amount: number, payer: Payer, minutes = 60): Promise<PixCharge> {
  const txid = (code + crypto.randomBytes(12).toString('hex')).replace(/[^A-Za-z0-9]/g, '').slice(0, 35); // 26-35 caracteres
  const r = await api('PUT', `/cob/${txid}`, {
    calendario: { expiracao: minutes * 60 },
    devedor: { cpf: payer.cpf.replace(/\D/g, ''), nome: payer.name.slice(0, 200) },
    valor: { original: amount.toFixed(2) },
    chave: process.env.SICOOB_PIX_CHAVE,
    solicitacaoPagador: `Pedido ${code} - Reis Store`,
  });
  if (r.status >= 300) throw new Error(`Sicoob cob ${r.status}: ${JSON.stringify(r.json).slice(0, 300)}`);
  const copia = r.json.pixCopiaECola ?? r.json.brcode;
  if (!copia) throw new Error('Sicoob não retornou o Pix copia e cola');
  return { gateway: 'sicoob', txid, code: copia, expiresAt: new Date(Date.now() + minutes * 60_000) };
}

export async function sicoobPixStatus(txid: string, expected: number): Promise<PixStatus> {
  const r = await api('GET', `/cob/${txid}`);
  if (r.status >= 300) throw new Error(`Sicoob consulta ${r.status}`);
  if (r.json.status === 'CONCLUIDA') {
    const pago = (r.json.pix ?? []).reduce((s: number, p: any) => s + Number(p.valor), 0);
    return pago + 0.009 >= expected ? 'pago' : 'pendente';
  }
  return String(r.json.status).startsWith('REMOVIDA') ? 'cancelado' : 'pendente';
}

/** Registra a URL de webhook na chave Pix (rodar uma vez: /admin/configuracoes → "Registrar webhook Sicoob"). */
export async function sicoobRegisterWebhook(url: string) {
  const r = await api('PUT', `/webhook/${encodeURIComponent(process.env.SICOOB_PIX_CHAVE!)}`, { webhookUrl: url });
  if (r.status >= 300) throw new Error(`Sicoob webhook ${r.status}: ${JSON.stringify(r.json).slice(0, 300)}`);
}
