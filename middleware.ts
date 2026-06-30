import { NextRequest, NextResponse } from 'next/server';
import { getSessionCookie } from 'better-auth/cookies';

const protectedPrefixes = [
  '/dashboard',
  '/assets',
  '/access-logs',
  '/security-events',
  '/users',
];

const authCookieNames = [
  'better-auth.session_token',
  'better-auth.session_data',
  'better-auth.dont_remember',
  'better-auth.account_data',
  '__Secure-better-auth.session_token',
  '__Secure-better-auth.session_data',
  '__Secure-better-auth.dont_remember',
  '__Secure-better-auth.account_data',
];

function redirectToLogin(request: NextRequest) {
  const loginUrl = new URL('/login', request.url);
  loginUrl.searchParams.set('redirect', request.nextUrl.pathname);

  const response = NextResponse.redirect(loginUrl);
  for (const cookieName of authCookieNames) {
    response.cookies.delete(cookieName);
  }

  return response;
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isProtected = protectedPrefixes.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );

  if (!isProtected) {
    return NextResponse.next();
  }

  const sessionCookie = getSessionCookie(request);
  if (!sessionCookie) {
    return redirectToLogin(request);
  }

  try {
    const sessionUrl = new URL('/api/auth/get-session', request.url);
    const sessionResponse = await fetch(sessionUrl, {
      headers: {
        cookie: request.headers.get('cookie') || '',
      },
      cache: 'no-store',
    });

    if (!sessionResponse.ok) {
      return redirectToLogin(request);
    }

    const session = await sessionResponse.json();
    if (!session?.user) {
      return redirectToLogin(request);
    }
  } catch {
    return redirectToLogin(request);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/assets/:path*',
    '/access-logs/:path*',
    '/security-events/:path*',
    '/users/:path*',
  ],
};
