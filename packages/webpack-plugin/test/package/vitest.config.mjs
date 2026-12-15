import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    testTimeout: 10 * 1000,
    server: {
      deps: {
        // Process the plugin through vitest so `vi.mock('webpack')` applies to its imports
        inline: ['bundle-stats-webpack-plugin'],
      },
    },
  },
});
