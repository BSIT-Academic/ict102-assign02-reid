// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  build: {
    // 1. Outputs page.html directly instead of page/index.html
    format: 'file', 
    // 2. Forces Astro to inject all project styles inside <style> tags in the HTML
    inlineStylesheets: 'always', 
  },
  vite: {
    plugins: [tailwindcss()],
    build: {
      // 3. Prevent Vite from code-splitting small scripts into extra asset files
      assetsInlineLimit: 100000000, 
      rollupOptions: {
        output: {
          // 4. Use a completely static string name for entry points.
          // Because stylesheets and script components are fully inlined, 
          // Vite only emits standard entries without hitting absolute path errors.
          entryFileNames: 'index.js',
          chunkFileNames: 'index.js',
          assetFileNames: '[name][extname]',
        },
      },
    },
  }
});
