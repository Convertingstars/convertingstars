import { NextResponse, type NextRequest } from 'next/server';

// URLs of the old site: English without a prefix (/use-cases/), German and Italian with one (/de/, /it/).
// Pages live under app/[lang], so unprefixed English URLs are rewritten to /en/... internally,
// and /en/... (never used on the old site) redirects to the unprefixed URL.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === '/en' || pathname.startsWith('/en/')) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || '/';
    return NextResponse.redirect(url, 308);
  }

  if (/^\/(de|it)(\/|$)/.test(pathname)) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/en${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // everything except API routes, Next internals, metadata routes and static files
  matcher: ['/((?!api|_next|images|favicon|icon|apple-icon|opengraph-image|robots\\.txt|sitemap\\.xml|.*\\.[a-zA-Z0-9]+$).*)'],
};
