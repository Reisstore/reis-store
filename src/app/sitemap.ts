import type { MetadataRoute } from 'next';
import { db } from '@/lib/db';
import { SITE } from '@/lib/config';
export const dynamic = 'force-dynamic';
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, cats, pages] = await Promise.all([
    db.product.findMany({ where: { published: true }, select: { handle: true, updatedAt: true } }),
    db.category.findMany({ where: { visible: true }, select: { path: true } }),
    db.page.findMany({ select: { slug: true } }),
  ]);
  return [
    { url: `${SITE.url}/`, priority: 1 },
    ...cats.map((c) => ({ url: `${SITE.url}/${c.path}/`, priority: 0.8 })),
    ...products.map((p) => ({ url: `${SITE.url}/produtos/${p.handle}/`, lastModified: p.updatedAt, priority: 0.7 })),
    ...pages.map((p) => ({ url: `${SITE.url}/${p.slug}/`, priority: 0.3 })),
  ];
}
