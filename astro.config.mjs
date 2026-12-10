import { defineConfig } from 'astro/config';

// Static site: every page is plain HTML, so it deploys anywhere (Vercel, Netlify, GitHub Pages).
export default defineConfig({
  output: 'static',
  devToolbar: { enabled: false },
});
