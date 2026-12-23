import { defineConfig, type Plugin } from 'vite';
import { redact } from '@tanstack/redact/vite';
import { themes } from './src/styles/tokens';

import { cloudflare } from '@cloudflare/vite-plugin';

const pageColors = (): Plugin => ({
  name: 'page-colors',
  transformIndexHtml: (html) =>
    html
      .replaceAll('__PAGE_LIGHT__', themes.light.page)
      .replaceAll('__PAGE_DARK__', themes.dark.page),
});

const inlineCss = (): Plugin => ({
  name: 'inline-css',
  apply: 'build',
  transformIndexHtml: {
    order: 'post',
    handler: (html, { bundle }) =>
      html.replace(
        /<link rel="stylesheet"[^>]*href="\/([^"]+)">/g,
        (link, file: string) => {
          const css = bundle?.[file];
          if (css?.type !== 'asset') return link;
          return `<style>${css.source}</style>`;
        },
      ),
  },
});

export default defineConfig({
  plugins: [
    redact({ environments: ['client'] }),
    pageColors(),
    inlineCss(),
    cloudflare(),
  ],
  esbuild: { jsx: 'automatic' },
  build: {
    rollupOptions: {
      output: {
        // Not directly in assets/: browsers may hold the HTML fallback cached as
        // immutable under the stylesheet's old URL.
        assetFileNames: ({ names }) =>
          names.some((name) => name.endsWith('.css'))
            ? 'assets/css/[name]-[hash][extname]'
            : 'assets/[name]-[hash][extname]',
      },
      onwarn(warning, warn) {
        if (
          warning.code === 'MODULE_LEVEL_DIRECTIVE' &&
          warning.message.includes('"use client"')
        )
          return;
        warn(warning);
      },
    },
  },
});
