import { createRequire } from 'node:module';
import { defineConfig } from 'tsdown';

const require = createRequire(import.meta.url);

export default defineConfig({
  outDir: 'lib',
  entry: './src/index.ts',
  format: 'cjs',
  outputOptions: {
    entryFileNames: '[name].js',
  },
  deps: {
    // yargs v18 and its dependencies are ESM only, bundle and compile them down to the
    // package engines target
    alwaysBundle: ['update-notifier', 'yargs'],
  },
  alias: {
    // string-width v7+ uses Intl.Segmenter and the regexp `v` flag (Node.js >= 20),
    // use the CJS v4 version (API compatible) to keep Node.js >= 14 support
    'string-width': require.resolve('string-width-cjs'),
    // wrap-ansi v8+ uses String.prototype.replaceAll (Node.js >= 15), use the CJS v7 version
    // (API compatible) to keep Node.js >= 14 support
    'wrap-ansi': require.resolve('wrap-ansi-cjs'),
  },
  define: {
    // yargs-parser v22 throws at runtime on Node.js < 20, lower the guard to the package engines
    'process.env.YARGS_MIN_NODE_VERSION': '"14"',
  },
  // yargs uses import.meta.url
  shims: true,
  dts: false,
  unbundle: false,
  hash: false,
  minify: false,
  sourcemap: false,
});
