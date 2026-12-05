import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [tailwindcss()],
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  esbuild: { jsx: 'automatic' },
  build: {
    outDir: 'assets/glass',
    emptyOutDir: false,
    lib: { entry: 'src/glass-portfolio.jsx', formats: ['es'], fileName: () => 'portfolio-glass.js' },
    cssCodeSplit: false,
    rollupOptions: { output: { assetFileNames: 'portfolio-glass.[ext]' } },
  },
});
