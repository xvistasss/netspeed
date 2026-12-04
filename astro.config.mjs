// @ts-check
import { readFileSync } from 'fs';
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';

import tailwindcss from '@tailwindcss/vite';

import cloudflare from '@astrojs/cloudflare';

const pkg = JSON.parse(readFileSync('./package.json', 'utf-8'));

// https://astro.build/config
export default defineConfig({
  site: 'https://freenetspeed.com',
  trailingSlash: 'always',
  output: 'server',
  markdown: {
    syntaxHighlight: 'prism',
  },
  integrations: [react()],
  devToolbar: {
    enabled: false,
  },

  adapter: cloudflare(),

  security: {
    checkOrigin: true,
    csp: true,
  },

  vite: {
    plugins: [
      tailwindcss(),
    ],
    define: {
      __APP_VERSION__: JSON.stringify(pkg.version)
    },
    optimizeDeps: {
      include: ['chart.js'],
      exclude: ['@astrojs/cloudflare', 'lucide-react'],
    },
    ssr: {
      noExternal: ['lucide-react'],
    },
  }
});
