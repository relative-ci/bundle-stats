import merge from 'lodash/merge';
import { generateReports } from '@bundle-stats/node-utils';
import validate from '@bundle-stats/plugin-webpack-validate';

import * as CONFIG from './config';

const DEFAULT_OPTIONS = {
  stats: {
    assets: true,
    chunks: true,
    modules: true,
    hash: true,
    builtAt: true,
  },
};

const PLUGIN_NAME = 'BundleStats';

export class BundleStatsWebpackPlugin {
  constructor(options) {
    this.options = options;
  }

  apply(compiler) {
    const { stats, ...options } = merge({}, DEFAULT_OPTIONS, this.options);

    // webpack >= 5 (and rspack) expose their API on the compiler instance; use it instead of
    // importing `webpack`, so the plugin works with the bundler that runs the compilation
    const { webpack } = compiler;

    if (webpack) {
      compiler.hooks.thisCompilation.tap(PLUGIN_NAME, (compilation) => {
        compilation.hooks.processAssets.tapPromise(
          {
            name: PLUGIN_NAME,
            stage: webpack.Compilation.PROCESS_ASSETS_STAGE_REPORT,
          },
          async () => {
            const outputPath = compilation?.options?.output?.path;
            const compilationStats = compilation.getStats().toJson(stats);
            const logger = compilation.getInfrastructureLogger
              ? compilation.getInfrastructureLogger(PLUGIN_NAME)
              : console;

            const invalid = validate(compilationStats);

            if (invalid) {
              logger.warn([invalid, CONFIG.OPTIONS_URL].join('\n'));
            }

            const newAssets = await generateReports(compilationStats, options, {
              outputPath,
              logger,
            });

            Object.entries(newAssets).forEach(([filename, report]) => {
              compilation.emitAsset(filename, new webpack.sources.RawSource(report.source), {
                development: true,
              });
            });
          },
        );
      });

      return;
    }

    compiler.hooks.emit.tapAsync(PLUGIN_NAME, async (compilation, callback) => {
      const outputPath = compilation?.options?.output?.path;
      const compilationStats = compilation.getStats().toJson(stats);
      const logger = compilation.getInfrastructureLogger
        ? compilation.getInfrastructureLogger(PLUGIN_NAME)
        : console;

      const invalid = validate(compilationStats);

      if (invalid) {
        logger.warn([invalid, CONFIG.OPTIONS_URL].join('\n'));
      }

      const newAssets = await generateReports(compilationStats, options, {
        outputPath,
        logger,
      });

      Object.entries(newAssets).forEach(([filename, report]) => {
        // eslint-disable-next-line no-param-reassign
        compilation.assets[filename] = {
          size: () => 0,
          source: () => report.source,
        };
      });

      callback();
    });
  }
}
