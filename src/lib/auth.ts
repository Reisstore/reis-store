// Token do painel = SHA-256 de ADMIN_PASSWORD (Web Crypto, funciona no middleware e no servidor)
export async function adminToken() {
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw) return null;
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('reis-admin:' + pw));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
}
