import { defineConfig } from 'tsdown';

export default defineConfig({
  outDir: 'lib',
  entry: './src/index.ts',
  format: 'cjs',
  outputOptions: {
    entryFileNames: '[name].js',
  },
  deps: {
    alwaysBundle: ['update-notifier', 'yargs', 'listr2', 'boxen'],
  },
  dts: false,
  unbundle: false,
  hash: false,
  minify: false,
  sourcemap: false,
});
