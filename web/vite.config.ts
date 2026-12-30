import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

/**
 * The browser application consumes the domain from source (ADR-0007).
 *
 * The alias is deliberate: pointing at `src/index.ts` keeps one copy of the algorithm and avoids a
 * build step in the development loop. The library keeps its NodeNext imports; Vite resolves the
 * `.js` specifiers to their TypeScript sources.
 */
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@portfolio/domain': fileURLToPath(new URL('../src/index.ts', import.meta.url)),
    },
  },
})
