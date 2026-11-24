import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { links } from './src/data/portfolio.js';

// Fills in the absolute-URL meta tags (canonical, og:url, og:image) when
// VITE_SITE_URL is set, and drops the ones that cannot work without it.
function siteUrlPlugin(siteUrl) {
  return {
    name: 'site-url',
    transformIndexHtml(html) {
      if (siteUrl) return html.replaceAll('__SITE_URL__', siteUrl.replace(/\/$/, ''));
      return html
        .split('\n')
        .filter((line) => !line.includes('data-requires-site-url'))
        .join('\n')
        .replaceAll('__SITE_URL__', '');
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const cvAvailable = existsSync(resolve('public', links.cv.replace(/^\//, '')));

  return {
    // For GitHub Pages project sites set VITE_BASE_PATH=/repo-name/
    base: env.VITE_BASE_PATH || '/',
    plugins: [react(), siteUrlPlugin(env.VITE_SITE_URL)],
    // Listen on all network interfaces so other devices on the same network
    // can open the site through the "Network" URL that Vite prints.
    server: { host: true },
    preview: { host: true },
    define: {
      // The Download Resume button only renders once the PDF exists in public/.
      __CV_AVAILABLE__: JSON.stringify(cvAvailable),
    },
  };
});
