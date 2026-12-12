import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
export default defineConfig({plugins:[tailwindcss()],define:{'process.env.NODE_ENV':JSON.stringify('production')},esbuild:{jsx:'automatic'},build:{outDir:'assets/loader',emptyOutDir:false,lib:{entry:'src/loader.jsx',formats:['es'],fileName:()=> 'loader.js'},cssCodeSplit:false,rollupOptions:{output:{assetFileNames:'loader.[ext]'}}}});
