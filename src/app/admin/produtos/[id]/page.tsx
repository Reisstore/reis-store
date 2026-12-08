import { notFound } from 'next/navigation';
import ProductForm, { load } from '@/components/admin/ProductForm';
export default async function EditProduct({ params, searchParams }: { params: { id: string }; searchParams: { ok?: string; erro?: string } }) {
  const p = await load(Number(params.id));
  if (!p) notFound();
  return <ProductForm p={p} ok={searchParams.ok} erro={searchParams.erro} />;
}
