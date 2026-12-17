import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  // Match all pathnames except for
  // - API routes
  // - Static files
  // - Internal Next.js paths
  // - Private client pages served without a locale (aromasxvibato, somaxvibato)
  matcher: ['/', '/(es|en)/:path*', '/((?!api|_next|_vercel|aromasxvibato|somaxvibato|.*\\..*).*)'],
};
