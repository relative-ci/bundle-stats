import { defineConfig } from 'tsdown';

export default defineConfig({
  entry: './src/index.ts',
  outDir: 'lib',
  format: ['cjs', 'esm'],
  deps: {
    // ESM-only packages: inline them so the CJS output does not `require()` ESM
    // modules. Match subpath imports too (eg: `stream-json/assembler.js`).
    alwaysBundle: [/^stream-json(\/|$)/, /^stream-chain(\/|$)/, 'find-cache-dir'],
  },
  dts: true,
  sourcemap: true,
  hash: false,
  minify: false,
});
