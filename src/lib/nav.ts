import { db } from './db';
import { menu } from './catalog';
import { NAV } from './config';
import type { NavEntry } from '@/components/NavBar';

const STATIC_ROUTES = new Set(['/', '/produtos/', '/contato/']);

export async function buildNav(): Promise<NavEntry[]> {
  const [tree, pages] = await Promise.all([menu(), db.page.findMany({ select: { slug: true } })]);
  const pageSet = new Set(pages.map((p) => `/${p.slug}/`));
  const byPath = new Map(tree.map((c) => [c.path, c]));
  const out: NavEntry[] = [];
  for (const it of NAV) {
    if (it.cat) {
      const c = byPath.get(it.cat);
      if (!c) continue;
      out.push({ label: it.label, href: it.href, children: c.children.map((s) => ({ label: s.name, href: `/${s.path}/`, children: s.children.map((g) => ({ label: g.name, href: `/${g.path}/` })) })) });
    } else if (it.all) {
      out.push({ label: it.label, href: it.href, children: tree.map((c) => ({ label: c.name, href: `/${c.path}/`, children: [] })) });
    } else if (STATIC_ROUTES.has(it.href) || pageSet.has(it.href)) {
      out.push({ label: it.label, href: it.href, children: [] });
    }
  }
  return out;
}

export async function welcomeCoupon() {
  // Só mostra a faixa de 1ª compra se o cupom existir e estiver ativo no painel.
  const c = await db.coupon.findFirst({ where: { code: 'BEMVINDO10', active: true } }).catch(() => null);
  if (!c || (c.expiresAt && c.expiresAt < new Date())) return null;
  const v = Number(c.value.toString());
  const off = c.type === 'percent' ? `${v.toLocaleString('pt-BR')}% OFF` : `R$${v.toLocaleString('pt-BR', { minimumFractionDigits: 2 })} OFF`;
  return { banner: `PRIMEIRA COMPRA? USE O CUPOM ${c.code} E GANHE ${off}`, adbar: `🔥 PRIMEIRA COMPRA? GANHE ${off} — CUPOM: ${c.code}` };
}
