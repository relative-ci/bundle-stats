import path from 'path';
import fs from 'fs/promises';
import { vi } from 'vitest';
import webpack from 'webpack';
import MemoryFS from 'memory-fs';
import { advanceTo } from 'jest-date-mock';

import { BundleStatsWebpackPlugin } from '../webpack-plugin';

advanceTo(new Date(2020, 10, 30));

vi.setConfig({ testTimeout: 10 * 1000 });

const CONTEXT = path.join(import.meta.dirname, '../../test/package/app');

const run = (compiler) =>
  new Promise((resolve, reject) => {
    compiler.run((error, stats) => (error ? reject(error) : resolve(stats)));
  });

describe('webpack plugin', () => {
  test('default config', async () => {
    expect.assertions(2);

    const compiler = webpack({
      mode: 'production',
      context: CONTEXT,
      plugins: [new BundleStatsWebpackPlugin()],
    });
    compiler.outputFileSystem = new MemoryFS();

    const stats = await run(compiler);
    expect(stats.hasErrors()).toBe(false);
    const { assets } = stats.toJson({ source: false, assets: true });
    const bundleStatsAsset = assets.find((asset) => asset.name.match(/bundle-stats\.html$/));
    expect(bundleStatsAsset).toBeTruthy();
  });

  test('baseline', async () => {
    expect.assertions(3);

    const compiler = webpack({
      mode: 'production',
      context: CONTEXT,
      plugins: [new BundleStatsWebpackPlugin({ baseline: true })],
    });
    compiler.outputFileSystem = new MemoryFS();

    const stats = await run(compiler);
    expect(stats.hasErrors()).toBe(false);
    const { assets } = stats.toJson({ source: false, assets: true });
    const bundleStatsAsset = assets.find((asset) => asset.name.match(/bundle-stats\.html$/));
    expect(bundleStatsAsset).toBeTruthy();
    const baselineAsset = assets.find((asset) =>
      asset.name.match(/node_modules\/\.cache\/bundle-stats\/baseline\.json$/),
    );
    expect(baselineAsset).toBeTruthy();
  });

  describe('compare', () => {
    // Create default baseline file
    const outputDir = path.join(import.meta.dirname, '../../node_modules/.cache/bundle-stats');
    const baselineFilepath = path.join(outputDir, 'baseline.json');
    // Create custom baseline file
    const customOutputDir = path.join(import.meta.dirname, 'dist');
    const customBaselineFilepath = path.join(customOutputDir, 'custom-baseline.json');

    beforeEach(async () => {
      await fs.mkdir(outputDir, { recursive: true });
      await fs.writeFile(
        baselineFilepath,
        JSON.stringify({
          assets: [
            {
              name: 'main.js',
              size: 20,
            },
          ],
        }),
      );

      await fs.mkdir(customOutputDir, { recursive: true });
      await fs.writeFile(
        customBaselineFilepath,
        JSON.stringify({
          assets: [
            {
              name: 'main.js',
              size: 25,
            },
          ],
        }),
      );

      vi.spyOn(global.console, 'info');
      vi.spyOn(global.console, 'warn');
    });

    afterEach(async () => {
      await fs.rm(baselineFilepath);
      await fs.rm(customBaselineFilepath);
    });

    test('should compare with baseline.json', async () => {
      const compiler = webpack({
        mode: 'production',
        context: CONTEXT,
        plugins: [new BundleStatsWebpackPlugin({ compare: true })],
      });
      compiler.outputFileSystem = new MemoryFS();

      const stats = await run(compiler);
      expect(stats.hasErrors()).toBe(false);

      /* eslint-disable no-console */
      expect(console.warn).not.toHaveBeenCalledWith(
        'Missing baseline stats, see "baseline" option.',
      );
      expect(console.info).toHaveBeenCalledWith(
        'Reading baseline data from ../node_modules/.cache/bundle-stats/baseline.json.',
      );
      expect(console.info).toHaveBeenCalledWith('Bundle Size — 27B (+35%).');
      /* eslint-enable no-console */

      const { assets } = stats.toJson({ source: false, assets: true });
      const bundleStatsAsset = assets.find((asset) => asset.name.match(/bundle-stats\.html$/));
      expect(bundleStatsAsset).toBeTruthy();
    });

    test('should compare and save baseline with custom baseline.json', async () => {
      const compiler = webpack({
        mode: 'production',
        output: {
          path: path.join(import.meta.dirname, 'dist'),
        },
        context: CONTEXT,
        plugins: [
          new BundleStatsWebpackPlugin({
            compare: true,
            baseline: true,
            baselineFilepath: './custom-baseline.json',
          }),
        ],
      });
      compiler.outputFileSystem = new MemoryFS();

      const stats = await run(compiler);
      expect(stats.hasErrors()).toBe(false);

      /* eslint-disable no-console */
      expect(console.warn).not.toHaveBeenCalledWith(
        'Missing baseline stats, see "baseline" option.',
      );
      expect(console.info).toHaveBeenCalledWith(
        'Reading baseline data from ./custom-baseline.json.',
      );
      expect(console.info).toHaveBeenCalledWith('Bundle Size — 27B (+8%).');
      /* eslint-enable no-console */

      const { assets } = stats.toJson({ source: false, assets: true });

      const bundleStatsAsset = assets.find((asset) => asset.name.match(/bundle-stats\.html$/));
      expect(bundleStatsAsset).toBeTruthy();

      const baselineAsset = assets.find((asset) => asset.name === 'custom-baseline.json');
      expect(baselineAsset).toBeTruthy();
    });
  });
});
