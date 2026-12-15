import { BundleStatsWebpackPlugin } from 'bundle-stats-webpack-plugin';

export default {
  mode: 'production',
  context: import.meta.dirname,
  plugins: [new BundleStatsWebpackPlugin()],
};
