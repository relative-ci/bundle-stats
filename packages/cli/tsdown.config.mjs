import { defineConfig } from 'tsdown';

export default defineConfig({
  outDir: 'dist',
  entry: './src/index.ts',
  format: 'esm',
  deps: {
    // Rewrite subpath imports of packages without an `exports` map (eg: `lodash/get`)
    // to the actual file (`lodash/get.js`), so Node's ESM resolver can load them.
    resolveDepSubpath: true,
  },
  dts: false,
  unbundle: false,
  hash: false,
  minify: false,
  sourcemap: false,
});
