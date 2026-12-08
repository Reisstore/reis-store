import ProductForm from '@/components/admin/ProductForm';
export default function NewProduct({ searchParams }: { searchParams: { erro?: string } }) {
  return <ProductForm p={null} erro={searchParams.erro} />;
}
