import type { APIRoute } from 'astro';

export const prerender = false;

// Legacy /brand/* URLs → canonical /product-category/* (301).
// Runs as a serverless function so every trailing-slash variant is covered
// (the vercel.json wildcard missed /brand/x/ with a trailing slash).
const SLUG_MAP: Record<string, string> = {
  'panda-dome': 'panda-dom',
};

export const GET: APIRoute = ({ params, redirect }) => {
  const raw = String(params.slug || '');
  const first = raw.split('/')[0];
  if (!first) return redirect('/', 301);
  const target = SLUG_MAP[first] || first;
  return redirect(`/product-category/${target}/`, 301);
};
