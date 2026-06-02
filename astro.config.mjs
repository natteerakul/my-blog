// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://my-blog.netlify.app', // ← update to your Netlify URL after first deploy
  integrations: [mdx(), sitemap()],
});
