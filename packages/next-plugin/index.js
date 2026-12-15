import { BundleStatsWebpackPlugin } from 'bundle-stats-webpack-plugin';

const createBundleStatsPlugin =
  (pluginOptions = {}) =>
  (nextConfig = {}) => ({
    ...nextConfig,
    webpack(config, options) {
      if (!options.defaultLoaders) {
        throw new Error(
          'This plugin is not compatible with Next.js versions below 5.0.0 https://err.sh/next-plugins/upgrade',
        );
      }

      const { dev, isServer } = options;

      if (!dev && !isServer) {
        config.plugins.push(new BundleStatsWebpackPlugin(pluginOptions));
      }

      if (typeof nextConfig.webpack === 'function') {
        return nextConfig.webpack(config, options);
      }

      return config;
    },
  });

export default createBundleStatsPlugin;

// Allow `require('next-plugin-bundle-stats')` (require(esm)) to return the function directly
export { createBundleStatsPlugin as 'module.exports' };
