import { fileURLToPath, URL } from 'node:url';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * Two build flavours only:
 *  - demo       -> dist-demo  (demo notice + marker allowed)
 *  - production -> dist       (backend forced; demo branch must be eliminated)
 *
 * __APP_MODE__ is a literal after `define`, so Rollup can drop the demo branch.
 */
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const isProduction = mode === 'production';
  const appMode = isProduction ? 'backend' : env.VITE_APP_MODE === 'backend' ? 'backend' : 'demo';

  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    define: {
      __APP_MODE__: JSON.stringify(appMode),
    },
    build: {
      outDir: isProduction ? 'dist' : 'dist-demo',
      emptyOutDir: true,
      sourcemap: false,
    },
    server: {
      host: '127.0.0.1',
      port: 5173,
      strictPort: true,
    },
  };
});
