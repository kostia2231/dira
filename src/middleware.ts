import createMiddleware from 'next-intl/middleware'
import { NextResponse, type NextRequest } from 'next/server'

const DEFAULT_LOCALE = 'de'

const intlMiddleware = createMiddleware({
  locales: ['de', 'ru', 'ua'],
  defaultLocale: DEFAULT_LOCALE,
  // hreflang links are rendered in <head> by src/lib/seo.ts (with the correct "uk" code);
  // the automatic Link header would advertise the invalid code "ua".
  alternateLinks: false
});

export default function middleware(request: NextRequest) {
  const response = intlMiddleware(request)

  // "/" redirects to the visitor's language. When that is the default language
  // (always the case for search engine crawlers) make the redirect permanent, so
  // "/" and "/de" are not treated as two competing home pages. "no-store" keeps
  // browsers from caching it, so a later language choice still applies.
  if (request.nextUrl.pathname === '/') {
    const location = response.headers.get('location')
    if (location && new URL(location, request.url).pathname === `/${DEFAULT_LOCALE}`) {
      const permanent = NextResponse.redirect(new URL(location, request.url), 308)
      response.headers.forEach((value, key) => {
        if (key.toLowerCase() !== 'location') permanent.headers.set(key, value)
      })
      permanent.headers.set('Cache-Control', 'no-store')
      return permanent
    }
  }

  return response
}

export const config = {
  matcher: ['/', '/(de|ru|ua)/:path*']
};
