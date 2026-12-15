import { defineConfig } from 'rollup';
import { bundleStats } from 'rollup-plugin-bundle-stats';

export default (bundleStatsOptions = {}) =>
  defineConfig({
    input: './src/index.js',
    output: {
      dir: './dist',
    },
    plugins: [bundleStats(bundleStatsOptions)],
  });
