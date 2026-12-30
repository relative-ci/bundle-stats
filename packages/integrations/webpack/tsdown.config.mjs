import { defineConfig } from 'tsdown';

export default defineConfig({
  entry: './src/index.js',
  outDir: 'dist',
  format: 'esm',
  platform: 'node',
  // `typings.d.ts` is hand-written — it uses declaration merging that TypeScript
  // cannot infer from the plain-JS source.
  dts: false,
  sourcemap: true,
  hash: false,
  minify: false,
  deps: {
    // Rewrite subpath imports of packages without an `exports` map (eg: `lodash/get`)
    // to the actual file (`lodash/get.js`), so Node's ESM resolver can load them.
    resolveDepSubpath: true,
  },
});
