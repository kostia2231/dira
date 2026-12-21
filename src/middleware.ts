import createMiddleware from 'next-intl/middleware'


export default createMiddleware({
  locales: ['de', 'ru', 'ua'],
  defaultLocale: 'de',
  // hreflang links are rendered in <head> by src/lib/seo.ts (with the correct "uk" code);
  // the automatic Link header would advertise the invalid code "ua".
  alternateLinks: false
});

export const config = {
  matcher: ['/', '/(de|ru|ua)/:path*']
};
