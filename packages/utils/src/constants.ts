export enum Source {
  webpack = 'webpack',
}

export type SourceData = Record<string, unknown>;

export enum InsightType {
  ERROR = 'error',
  INFO = 'info',
  WARNING = 'warning',
}

/**
 * Generic metric type names
 */
export enum MetricTypes {
  Numeric = 'METRIC_TYPE_NUMERIC',
  Score = 'METRIC_TYPE_SCORE',
  FileSize = 'METRIC_TYPE_FILE_SIZE',
  Duration = 'METRIC_TYPE_DURATION',
  Percentage = 'METRIC_TYPE_PERCENTAGE',
}

/**
 * Metric type base configuration
 */
export interface MetricTypeConfig {
  /**
   * Increased values are regressions, decreased values are improvements
   */
  biggerIsBetter?: boolean | null;
  /**
   * Value formatter
   */
  formatter: (value: number | null) => string;
}

/**
 * Source metric configuration
 */
export interface MetricConfig {
  label: string;
  type: MetricTypes;
  description?: string;
  /**
   * Documentation URL
   */
  url?: string;
  /**
   * Positive delta values are regressions and negative delta values are improvements
   * overrides MetricTypeConfig['biggerIsBetter']
   */
  biggerIsBetter?: MetricTypeConfig['biggerIsBetter'];
  /**
   * Do not show the delta
   */
  skipDelta?: boolean;
}

export type Metric = MetricTypeConfig & MetricConfig;

export enum DeltaType {
  HIGH_NEGATIVE = 'HIGH_NEGATIVE',
  NEGATIVE = 'NEGATIVE',
  LOW_NEGATIVE = 'LOW_NEGATIVE',
  NO_CHANGE = 'NO_CHANGE',
  CHANGE = 'CHANGE',
  LOW_POSITIVE = 'LOW_POSITIVE',
  POSITIVE = 'POSITIVE',
  HIGH_POSITIVE = 'HIGH_POSITIVE',
}

export type MetricRunInfoDeltaType = `${DeltaType}`;

/**
 * Metric data for a job/run
 */
export interface MetricRun {
  value: number;
}

export interface MetricRunDelta {
  delta: number;
  deltaPercentage: number;
}

export interface MetricRunInfoBaseline {
  value: number;
  displayValue: string;
}

export interface MetricRunInfo extends MetricRunInfoBaseline {
  delta: number;
  deltaPercentage: number;
  deltaType: MetricRunInfoDeltaType;
  displayDelta: string;
  displayDeltaPercentage: string;
  regression?: boolean | null;
}

export type JobSection<T = object> = Record<Source, T>;

export enum JobSectionId {
  meta = 'meta',
  insights = 'insights',
  summary = 'summary',
  metrics = 'metrics',
  rawData = 'rawData',
}

export interface WebpackChunk {
  id: string;
  name: string;
}

export interface JobMeta {
  [Source.webpack]: {
    /**
     * Webpack chunks data
     */
    chunks?: Array<WebpackChunk>;
  };
}

export interface JobSummaryItem {
  baseline: number;
  current: number;
}

export interface JobInsight<T = object> {
  type: InsightType;
  data: T & { text?: string };
}

export interface JobInsightAssetsSizeTotalData {
  md: string;
  text: string;
  info: MetricRunInfo;
}
export type JobInsightDuplicatePackagesData = Record<string, Array<string>>;

export interface JobInsightDuplicatePackagesV3Data {
  packages: Record<string, Array<string>>;
}

export interface JobInsightNewPackagesData {
  packages: Array<string>;
}

export type JobSummarySource = Record<string, JobSummaryItem>;
export type JobSummary = JobSection<JobSummarySource>;

export interface JobInsights {
  [Source.webpack]: {
    assetsSizeTotal: JobInsight<JobInsightAssetsSizeTotalData>;
    duplicatePackages?: JobInsight<JobInsightDuplicatePackagesData>;
    duplicatePackagesV3?: JobInsight<JobInsightDuplicatePackagesV3Data>;
    newPackages?: JobInsight<JobInsightNewPackagesData>;
  };
}

export interface JobInsightsInfo {
  duplicatePackages?: JobInsights['webpack']['duplicatePackagesV3'];
  newPackages?: JobInsights['webpack']['newPackages'];
}

export type JobMetricsSource = Record<string, MetricRun | Record<string, MetricRun>>;
export type JobMetrics = JobSection<JobMetricsSource>;

export interface JobData {
  [JobSectionId.meta]?: JobMeta;
  [JobSectionId.insights]?: JobInsights;
  [JobSectionId.summary]?: JobSummary;
  [JobSectionId.metrics]?: JobMetrics;
  [JobSectionId.rawData]?: JobSection;
}

export interface Job extends JobData {
  internalBuildNumber: number;
  // @TODO(v5): Remove or move to report
  label: string;
}
