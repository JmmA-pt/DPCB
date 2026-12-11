import { defineConfig } from 'vite';

interface HtmlTransformPlugin {
  name: string;
  transformIndexHtml(html: string): string;
}

function dynamicPcbVitePlugin(): HtmlTransformPlugin {
  return {
    name: 'dynamic-pcb-vite-entry',
    transformIndexHtml(html: string): string {
      return html
        .replace(/\s*<link[^>]*href="\.\/assets\/styles\.css"[^>]*>\s*/i, '\n')
        .replace(
          /\s*<script[^>]*src="\.\/assets\/boards\.js"[^>]*><\/script>\s*<script[^>]*src="\.\/assets\/app\.js"[^>]*><\/script>/i,
          '\n  <script type="module" src="/src/web/entry.ts"></script>'
        );
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [dynamicPcbVitePlugin()],
  server: {
    port: 5173,
    strictPort: false,
  },
  build: {
    outDir: 'dist/vite',
    emptyOutDir: true,
  },
});
