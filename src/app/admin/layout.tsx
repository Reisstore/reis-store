import Link from 'next/link';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { logout } from './actions';
import { isAdmin } from '@/lib/auth';
export const dynamic = 'force-dynamic';
export const metadata = { title: 'Painel', robots: { index: false } };
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const path = headers().get('x-pathname') ?? '';
  if (path.startsWith('/admin/login')) return <div className="mx-auto max-w-6xl px-4 py-6">{children}</div>;
  if (!(await isAdmin())) redirect('/admin/login/');
  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <div className="mb-6 flex items-center gap-4 border-b border-line pb-4 text-sm">
        <b className="text-gold">PAINEL</b>
        <Link href="/admin/" className="hover:text-gold">Pedidos</Link>
        <Link href="/admin/produtos/" className="hover:text-gold">Produtos</Link>
        <Link href="/admin/cupons/" className="hover:text-gold">Cupons</Link>
        <Link href="/admin/configuracoes/" className="hover:text-gold">Frete e pagamento</Link>
        <form action={logout} className="ml-auto"><button className="text-mute hover:text-cream">Sair</button></form>
      </div>
      {children}
    </div>
  );
}
