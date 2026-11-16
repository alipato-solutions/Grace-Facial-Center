// @ts-check
import { defineConfig } from 'astro/config';

// The live address of the site. Open Graph images and schema.org need full URLs,
// so set this before you deploy. Netlify (URL) and Vercel
// (VERCEL_PROJECT_PRODUCTION_URL) fill it in automatically; anywhere else,
// set SITE_URL, or replace the fallback below with your real domain.
const site =
  process.env.SITE_URL ||
  process.env.URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  'https://gracefacialcenter.example';

export default defineConfig({
  site,
  output: 'static',
  build: { format: 'directory' },
});
