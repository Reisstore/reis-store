// Fotos enviadas pelo painel. No Netlify usa Netlify Blobs; fora dele (teste local) grava em .uploads/.
import { promises as fs } from 'fs';
import path from 'path';

const LOCAL = path.join(process.cwd(), '.uploads');
const onNetlify = () => !!(process.env.NETLIFY || process.env.NETLIFY_BLOBS_CONTEXT || process.env.SITE_ID || process.env.DEPLOY_ID || process.env.AWS_LAMBDA_FUNCTION_NAME);

async function store() {
  const { getStore } = await import('@netlify/blobs');
  return getStore({ name: 'produtos', consistency: 'strong' });
}

export async function putImage(key: string, data: ArrayBuffer, type: string) {
  if (onNetlify()) { await (await store()).set(key, data, { metadata: { type } }); return; }
  await fs.mkdir(LOCAL, { recursive: true });
  await fs.writeFile(path.join(LOCAL, key), Buffer.from(data));
  await fs.writeFile(path.join(LOCAL, key + '.type'), type);
}

export async function getImage(key: string): Promise<{ data: ArrayBuffer; type: string } | null> {
  if (onNetlify()) {
    const r = await (await store()).getWithMetadata(key, { type: 'arrayBuffer' });
    return r ? { data: r.data as ArrayBuffer, type: String(r.metadata?.type ?? 'image/jpeg') } : null;
  }
  try {
    const b = await fs.readFile(path.join(LOCAL, key));
    const type = await fs.readFile(path.join(LOCAL, key + '.type'), 'utf8').catch(() => 'image/jpeg');
    return { data: b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) as ArrayBuffer, type };
  } catch { return null; }
}
