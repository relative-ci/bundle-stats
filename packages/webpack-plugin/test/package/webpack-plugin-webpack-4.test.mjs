import path from 'path';
import { describe, expect, test, vi } from 'vitest';
import MemoryFS from 'memory-fs';
import webpack4 from 'webpack4';

import config from './app/webpack.config.mjs';

vi.mock('webpack', async () => import('webpack4'));

describe('webpack plugin package', () => {
  test('webpack4', async () => {
    const fs = new MemoryFS();

    const compiler = webpack4(config);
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
