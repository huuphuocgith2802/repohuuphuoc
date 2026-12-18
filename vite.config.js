import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function sourceEntryForVite() {
  return {
    name: 'source-entry-for-vite',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return html
          .replace(/<link[^>]*href="\.\/assets\/[^"]+\.css"[^>]*>\s*/g, '')
          .replace(
            /<script[^>]*src="\.\/assets\/[^"]+\.js"[^>]*><\/script>/g,
            '<script type="module" src="/src/main.jsx"></script>'
          );
      },
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [sourceEntryForVite(), react()],
});
