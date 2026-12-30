import { defineConfig } from 'tsdown';

export default defineConfig({
  entry: './src/index.ts',
  outDir: 'dist',
  format: 'esm',
  dts: true,
  sourcemap: true,
  hash: false,
  minify: false,
  deps: {
    neverBundle: ['webpack'],
  },
});
