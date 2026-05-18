import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value;
  const { pathname } = request.nextUrl;

  // Define public routes
  const isPublicRoute = pathname === '/auth' || pathname === '/auth/reset-password' || pathname === '/';

  // If user is not logged in and tries to access protected route
  if (!token && !isPublicRoute) {
    return NextResponse.redirect(new URL('/auth', request.url));
  }

  // If user is logged in and tries to access auth page
  if (token && pathname === '/auth') {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: [
    '/dashboard/:path*',
    '/profile/:path*',
    '/timetable/:path*',
    '/auth',
  ],
};
