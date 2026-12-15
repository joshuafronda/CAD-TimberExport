const rawUrl =
  process.env.APP_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '') ||
  'https://tidemark.web.app';

export const SITE_URL = rawUrl.startsWith('http') ? rawUrl : `https://${rawUrl}`;
