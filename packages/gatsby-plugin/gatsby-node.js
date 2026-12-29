import { BundleStatsWebpackPlugin } from 'bundle-stats-webpack-plugin';

export const onCreateWebpackConfig = ({ stage, actions }, options) => {
  if (stage === 'build-javascript') {
    actions.setWebpackConfig({
      plugins: [new BundleStatsWebpackPlugin(options)],
    });
  }
};
