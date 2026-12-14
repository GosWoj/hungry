import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const { REACT_APP_API_KEY } = loadEnv(mode, process.cwd(), 'REACT_APP_API_KEY');

  return {
    plugins: [react()],
    build: { outDir: 'build' },
    define: {
      'import.meta.env.REACT_APP_API_KEY': JSON.stringify(REACT_APP_API_KEY ?? ''),
    },
  };
});
