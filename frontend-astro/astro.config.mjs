// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

import sentry from '@sentry/astro';

import { visualizer } from 'rollup-plugin-visualizer';

// https://astro.build/config
export default defineConfig({
  output: 'server',
  adapter: cloudflare(),
  integrations: [react(), sentry()],

  vite: {
    ssr: {
      noExternal: ['framer-motion', 'gsap', 'lucide-react']
    },
    plugins: [
      tailwindcss(),
      visualizer({
        emitFile: true,
        filename: 'stats.html',
      })
    ]
  }
});