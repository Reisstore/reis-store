import Link from 'next/link';
export default function NotFound() {
  return <div className="py-24 text-center"><h1 className="text-3xl font-extrabold">Página não encontrada</h1><Link href="/" className="btn-gold mt-6">Voltar para a loja</Link></div>;
}
