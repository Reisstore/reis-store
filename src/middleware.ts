import { NextResponse, type NextRequest } from 'next/server';
// Só barra quem não tem o cookie; a conferência de verdade é feita no servidor (layout e ações do painel).
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const headers = new Headers(req.headers);
  headers.set('x-pathname', pathname);
  if (!pathname.startsWith('/admin/login') && !req.cookies.get('rs_admin')) return NextResponse.redirect(new URL('/admin/login/', req.url));
  return NextResponse.next({ request: { headers } });
}
export const config = { matcher: ['/admin/:path*'] };
