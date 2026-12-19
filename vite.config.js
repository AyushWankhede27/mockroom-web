import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Components use JSX inside .js files, so every .js file is parsed as JSX.
// The loader must be set for both the app build and the dependency scanner.
export default defineConfig({
  plugins: [react()],
  esbuild: {
    loader: 'jsx',
    include: /src\/.*\.jsx?$/,
    exclude: [],
  },
  optimizeDeps: {
    esbuildOptions: {
      loader: { '.js': 'jsx' },
    },
  },
});
