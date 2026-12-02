import { NextResponse, type NextRequest } from 'next/server';
import { adminToken } from './lib/auth';
export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname.startsWith('/admin/login')) return NextResponse.next();
  const t = await adminToken();
  if (!t || req.cookies.get('rs_admin')?.value !== t) return NextResponse.redirect(new URL('/admin/login/', req.url));
  return NextResponse.next();
}
export const config = { matcher: ['/admin/:path*'] };
