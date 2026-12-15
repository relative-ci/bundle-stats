import path from 'path';
import { describe, expect, test } from 'vitest';
import MemoryFS from 'memory-fs';
import webpack5 from 'webpack';

import config from './app/webpack.config.mjs';

describe('webpack plugin package', () => {
  test('webpack5', async () => {
    const fs = new MemoryFS();

    const compiler = webpack5(config);
    compiler.outputFileSystem = fs;

    const stats = await new Promise((resolve, reject) => {
      compiler.run((error, result) => (error ? reject(error) : resolve(result)));
    });

    expect(stats.hasErrors()).toBe(false);
    const report = fs.readFileSync(
      path.join(import.meta.dirname, './dist/bundle-stats.html'),
      'utf-8',
    );
    expect(report).toBeTruthy();
  });
});
