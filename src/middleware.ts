import type { MiddlewareHandler } from 'astro';

const exactGonePaths = new Set([
  '/coronavirus-disease-2019/',
  '/content-review-712-291074-034456bebd16/',
  '/आपका-शुरुआती-गाइड-ipl-क्रिके/',
]);

const gonePatterns = [
  /^\/content-review-[a-z0-9-]+\/?$/i,
];

function normalizePath(pathname: string) {
  let path = pathname;
  try {
    path = decodeURIComponent(pathname);
  } catch {}
  path = path.toLowerCase();
  return path.endsWith('/') ? path : `${path}/`;
}

function goneResponse() {
  return new Response(
    '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex,noarchive"><title>410 Gone</title></head><body><h1>Gone</h1><p>This page has been permanently removed.</p></body></html>',
    {
      status: 410,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'X-Robots-Tag': 'noindex, noarchive',
        'Cache-Control': 'public, max-age=3600',
      },
    },
  );
}

export const onRequest: MiddlewareHandler = (context, next) => {
  const path = normalizePath(context.url.pathname);
  if (exactGonePaths.has(path) || gonePatterns.some(pattern => pattern.test(path))) {
    return goneResponse();
  }
  return next();
};
