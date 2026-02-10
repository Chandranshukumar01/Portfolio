// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

import sentry from '@sentry/astro';

import { visualizer } from 'rollup-plugin-visualizer';

// https://astro.build/config
// CI Test: Trigger workflow run
export default defineConfig({
  output: 'static',
  adapter: cloudflare(),
  integrations: [
    react(),
    sentry({
      // Disable server-side instrumentation for Cloudflare Workers compatibility
      // @sentry/node uses Node.js built-ins that don't exist in Workers runtime
      enabled: {
        client: true,
        server: false,
      },
      sourceMapsUploadOptions: {
        enabled: !!process.env.SENTRY_AUTH_TOKEN,
      },
    }),
  ],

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