import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";
export default defineConfig({
 plugins:[react(),tailwindcss()],
 resolve:{alias:{"@":fileURLToPath(new URL(".",import.meta.url))}},
 publicDir:false,
 define:{"process.env.NODE_ENV":JSON.stringify("production")},
 build:{outDir:"assets/ui",emptyOutDir:false,lib:{entry:"src/main.tsx",formats:["es"],fileName:()=>"app.js",cssFileName:"app"},rollupOptions:{output:{assetFileNames:"[name][extname]"}}}
});
