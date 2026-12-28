import { defineConfig } from 'tsdown';

export default defineConfig({
  entry: './src/index.js',
  outDir: 'dist',
  format: ['esm'],
  platform: 'browser',
  target: 'esnext',
  dts: true,
  sourcemap: true,
  hash: false,
  minify: false,
  deps: {
    // Rewrite subpath imports of packages without an `exports` map (eg: `lodash/get`)
    // to the actual file (`lodash/get.js`), so Node's ESM resolver can load them.
    resolveDepSubpath: true,
  },
  unbundle: true,
  css: {
    // Keep the `import './x.css'` statements in the emitted modules, so consumers
    // pull each component's styles in through the JS graph (as before this migration).
    // Safe now that the output is ESM-only — it was invalid CommonJS in a CJS bundle.
    inject: true,
    modules: {
      generateScopedName: 'ui-[hash]-[local]',
    },
  },
  // `to` is the destination *directory* — the `from` basename is appended to it.
  copy: [
    { from: 'src/css', to: 'dist' },
    { from: 'src/assets/icons.svg', to: 'dist/assets' },
  ],
});
