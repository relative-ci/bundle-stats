import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    server: {
      deps: {
        // Process the plugin and cli-utils through vitest so `vi.mock('fs/promises')`
        // applies to their imports
        inline: ['rollup-plugin-bundle-stats', '@bundle-stats/cli-utils'],
      },
    },
  },
});
