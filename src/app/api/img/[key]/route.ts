import { getImage } from '@/lib/blob';
export const dynamic = 'force-dynamic';
export async function GET(_: Request, { params }: { params: { key: string } }) {
  if (!/^[a-z0-9-]+\.(jpg|jpeg|png|webp|gif|avif)$/i.test(params.key)) return new Response('not found', { status: 404 });
  const img = await getImage(params.key);
  if (!img) return new Response('not found', { status: 404 });
  return new Response(img.data, { headers: { 'Content-Type': img.type, 'Cache-Control': 'public, max-age=31536000, immutable' } });
}
