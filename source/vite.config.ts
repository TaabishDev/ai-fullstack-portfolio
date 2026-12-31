import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({base:'./',publicDir:'site',plugins:[react()],build:{assetsInlineLimit:1000000,assetsDir:'',rollupOptions:{output:{inlineDynamicImports:true,entryFileNames:'portfolio-[hash].js',assetFileNames:'[name]-[hash][extname]'}}}});
