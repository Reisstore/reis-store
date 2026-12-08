import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { logout } from './actions';
import { isAdmin } from '@/lib/auth';
import { db } from '@/lib/db';
import Sidebar from '@/components/admin/Sidebar';
export const dynamic = 'force-dynamic';
export const metadata = { title: 'Painel', robots: { index: false } };
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const path = headers().get('x-pathname') ?? '';
  if (path.startsWith('/admin/login')) return <div className="adm min-h-screen bg-[#f6f6f7] px-4 py-6">{children}</div>;
  if (!(await isAdmin())) redirect('/admin/login/');
  const pending = await db.order.count({ where: { status: { in: ['pendente', 'pago'] } } });
  return (
    <div className="adm min-h-screen bg-[#f6f6f7]">
      <Sidebar pending={pending} logout={logout} />
      <main className="lg:pl-[240px]"><div className="mx-auto max-w-[1180px] px-4 py-6 md:px-8">{children}</div></main>
    </div>
  );
}
