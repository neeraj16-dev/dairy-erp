import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  // Try to get token from cookies
  const token = request.cookies.get('token')?.value;
  const pathname = request.nextUrl.pathname;

  // Only protect dashboard routes
  if (pathname.startsWith('/dashboard')) {
    const isDashboardLogin = pathname === '/dashboard/login';

    if (!token && !isDashboardLogin) {
      return NextResponse.redirect(new URL('/dashboard/login', request.url));
    }

    if (token && isDashboardLogin) {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }
  }

  // Allow the request to proceed for all other pathways
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}
