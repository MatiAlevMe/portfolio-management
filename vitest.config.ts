import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  resolve: {
    // The browser app imports the domain through this alias (ADR-0007); tests that exercise the
    // adapter need the same resolution as Vite.
    alias: {
      '@portfolio/domain': fileURLToPath(new URL('./src/index.ts', import.meta.url)),
    },
  },
  test: {
    include: ['tests/**/*.test.ts', 'web/src/**/*.test.ts'],
    environment: 'node',
  },
})
