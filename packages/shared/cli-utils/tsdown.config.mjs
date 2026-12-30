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
    // Rewrite subpath imports of packages without an `exports` map (eg: `lodash/get`)
    // to the actual file (`lodash/get.js`), so Node's ESM resolver can load them.
    resolveDepSubpath: true,
  },
});
