import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { MetricRunInfoDeltaType } from '@bundle-stats/utils';

import { getWrapperDecorator } from '../../stories';
import { MetricsTable } from '.';

const RUNS = [
  {
    internalBuildNumber: 2,
    label: 'Job #2',
  },
  {
    internalBuildNumber: 1,
    label: <a href="#noop">Job #1</a>,
  },
];

const ITEMS_SINGLE_RUN = [
  {
    key: 'webpack.assets.totalSizeByTypeALL',
    label: 'Total Size',
    biggerIsBetter: false,
    changed: false,
    runs: [
      {
        value: 873421,
        displayValue: '852.95KB',
      },
    ],
  },
  {
    key: 'webpack.packageCount',
    label: 'Packages',
    biggerIsBetter: false,
    changed: false,
    runs: [
      {
        value: 980,
        displayValue: '980',
      },
    ],
  },
  {
    key: 'webpack.duplicatePackagesCount',
    label: 'Duplicate Packages',
    biggerIsBetter: false,
    changed: false,
    runs: [
      {
        value: 60,
        displayValue: '60',
      },
    ],
  },
  {
    key: 'webpack.assets.totalSizeByTypeJS',
    label: 'JS',
    biggerIsBetter: false,
    changed: false,
    runs: [
      {
        value: 344232,
        displayValue: '336.16KB',
      },
    ],
  },
  {
    key: 'webpack.sizes.totalSizeByTypeCSS',
    label: 'CSS',
    biggerIsBetter: false,
    changed: false,
    runs: [
      {
        value: 81920,
        displayValue: '80KB',
      },
    ],
  },
];

const ITEMS_MULTIPLE_RUNS = [
  {
    key: 'webpack.assets.totalSizeByTypeALL',
    label: 'Total Size',
    biggerIsBetter: false,
    changed: true,
    runs: [
      {
        value: 873421,
        displayValue: '852.95KB',
        delta: 751090,
        displayDelta: '+700KB',
        deltaPercentage: 613.98,
        displayDeltaPercentage: '+613.98%',
        deltaType: 'HIGH_NEGATIVE' as MetricRunInfoDeltaType,
      },
      {
        value: 122331,
        displayValue: '119.46KB',
      },
    ],
  },
  {
    key: 'webpack.packageCount',
    label: 'Packages',
    biggerIsBetter: false,
    changed: true,
    runs: [
      {
        value: 1000,
        displayValue: '1000',
        delta: 20,
        displayDelta: '+20',
        deltaPercentage: 2.0408163,
        displayDeltaPercentage: '+2.04%',
        deltaType: 'LOW_NEGATIVE' as MetricRunInfoDeltaType,
      },
      {
        value: 980,
        displayValue: '980',
      },
    ],
  },
  {
    key: 'webpack.duplicatePackagesCount',
    label: 'Duplicate Packages',
    biggerIsBetter: false,
    changed: true,
    runs: [
      {
        value: 60,
        displayValue: '60',
        delta: -10,
        displayDelta: '-10',
        deltaPercentage: -14.2857143,
        displayDeltaPercentage: '-14.29%',
        deltaType: 'POSITIVE' as MetricRunInfoDeltaType,
      },
      {
        value: 70,
        displayValue: '70',
      },
    ],
  },
  {
    key: 'webpack.duplicateModulesCount',
    label: 'Duplicate Modules',
    biggerIsBetter: false,
    changed: true,
    runs: [
      {
        value: 76,
        displayValue: '76',
        delta: -2,
        displayDelta: '-2',
        deltaPercentage: -2.5641026,
        displayDeltaPercentage: '-2.56%',
        deltaType: 'LOW_POSITIVE' as MetricRunInfoDeltaType,
      },
      {
        value: 78,
        displayValue: '78',
      },
    ],
  },
  {
    key: 'webpack.assets.totalSizeByTypeJS',
    label: 'JS',
    biggerIsBetter: false,
    changed: true,
    runs: [
      {
        value: 344232,
        displayValue: '336.16KB',
        delta: 344232,
        displayDelta: '+100%',
        deltaPercentage: 100,
        displayDeltaPercentage: '+100%',
        deltaType: 'HIGH_NEGATIVE' as MetricRunInfoDeltaType,
      },
      null,
    ],
  },
  {
    key: 'webpack.sizes.totalSizeByTypeCSS',
    label: 'CSS',
    biggerIsBetter: false,
    changed: false,
    runs: [
      {
        value: 81920,
        displayValue: '80KB',
        delta: 0,
        displayDelta: '0B',
        deltaPercentage: 0,
        displayDeltaPercentage: '0%',
        deltaType: 'NO_CHANGE' as MetricRunInfoDeltaType,
      },
      {
        value: 81920,
        displayValue: '80KB',
      },
    ],
  },
];

const meta = {
  title: 'Components/MetricsTable',
  component: MetricsTable,
  decorators: [getWrapperDecorator()],
} satisfies Meta<typeof MetricsTable>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    runs: RUNS.slice(0, 1),
    items: ITEMS_SINGLE_RUN,
  },
};

export const MultipleRuns: Story = {
  args: {
    runs: RUNS,
    items: ITEMS_MULTIPLE_RUNS,
  },
};

export const WithHeaderSum: Story = {
  args: {
    runs: RUNS,
    items: [ITEMS_MULTIPLE_RUNS[0], ITEMS_MULTIPLE_RUNS[4]],
    showHeaderSum: true,
  },
};

export const Empty: Story = {
  args: {
    runs: RUNS,
    items: [],
  },
};
