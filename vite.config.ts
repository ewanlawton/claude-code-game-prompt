import {defineConfig} from 'vite';
export default defineConfig({base:'./',build:{target:'es2020',assetsInlineLimit:100000,chunkSizeWarningLimit:2000},server:{host:true}});
