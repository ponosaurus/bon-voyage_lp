import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ command }) => {
  const envBase = (
    globalThis as { process?: { env?: Record<string, string | undefined> } }
  ).process?.env?.VITE_BASE_PATH;

  return {
    base: envBase ?? (command === 'build' ? '/bon-voyage_lp/' : '/'),
    plugins: [react(), tailwindcss()],
  };
});
