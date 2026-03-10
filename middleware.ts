import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;

  // Protect all routes starting with /admin, except /admin/login
  if (path.startsWith('/admin') && path !== '/admin/login') {
    const isAuthenticated = request.cookies.get('admin-auth');
    
    if (!isAuthenticated) {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
  }

  return NextResponse.next();
}