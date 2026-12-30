import {
  extractModulesPackagesDuplicate,
  getDuplicatePackagesInsight,
} from '../modules-packages-duplicate';

describe('Webpack/extract/extractModulesPackagesDuplicate', () => {
  describe('getDuplicatePackagesInsight', () => {
    test('should not return insight when there are no duplicate packages', () => {
      expect(getDuplicatePackagesInsight({})).toBeFalsy();
      expect(getDuplicatePackagesInsight({}, {})).toBeFalsy();
    });

    test('should return insight when there are duplicate packages', () => {
      expect(
        getDuplicatePackagesInsight({
          'package-a': ['package-a', 'package-a~1'],
          'package-b': ['package-b', 'package-b~1'],
        }),
      ).toEqual({
        type: 'warning',
        data: {
          packages: {
            'package-a': ['package-a', 'package-a~1'],
            'package-b': ['package-b', 'package-b~1'],
          },
          text: 'Bundle contains 2 duplicate packages',
        },
      });
    });

    test('should return insight when there are new duplicate packages and the baseline has none', () => {
      expect(
        getDuplicatePackagesInsight(
          {
            'package-a': ['package-a', 'package-a~1'],
            'package-b': ['package-b', 'package-b~1'],
          },
          {},
        ),
      ).toEqual({
        type: 'error',
        data: {
          packages: {
            'package-a': ['package-a', 'package-a~1'],
            'package-b': ['package-b', 'package-b~1'],
          },
          text: 'Bundle introduced 2 duplicate packages',
        },
      });
    });

    test('should return insight when there are duplicate packages but no baseline change', () => {
      expect(
        getDuplicatePackagesInsight(
          {
            'package-a': ['package-a', 'package-a~1'],
            'package-b': ['package-b', 'package-b~1'],
          },
          {
            'package-a': ['package-a', 'package-a~1'],
            'package-b': ['package-b', 'package-b~1'],
          },
        ),
      ).toEqual({
        type: 'warning',
        data: {
          packages: {
            'package-a': ['package-a', 'package-a~1'],
            'package-b': ['package-b', 'package-b~1'],
          },
          text: 'Bundle contains 2 duplicate packages',
        },
      });
    });

    test('should return insight when there are new duplicate packages and baseline changes', () => {
      expect(
        getDuplicatePackagesInsight(
          {
            'package-a': ['package-a', 'package-a~1', 'package-a~2'],
            'package-b': ['package-b', 'package-b~1'],
          },
          {
            'package-a': ['package-a', 'package-a~1'],
            'package-b': ['package-b', 'package-b~1'],
          },
        ),
      ).toEqual({
        type: 'error',
        data: {
          packages: {
            'package-a': ['package-a', 'package-a~1', 'package-a~2'],
            'package-b': ['package-b', 'package-b~1'],
          },
          text: 'Bundle introduced 1 duplicate package',
        },
      });
    });

    test('should return insight when there are new and removed duplicate packages', () => {
      expect(
        getDuplicatePackagesInsight(
          {
            'package-a': ['package-a', 'package-a~1'],
          },
          {
            'package-b': ['package-b', 'package-b~1'],
          },
        ),
      ).toEqual({
        type: 'error',
        data: {
          packages: { 'package-a': ['package-a', 'package-a~1'] },
          text: 'Bundle introduced 1 and removed 1 duplicate package',
        },
      });
    });

    test('should return insight when there are removed duplicate packages and remaining duplicate packages', () => {
      expect(
        getDuplicatePackagesInsight(
          {
            'package-b': ['package-b', 'package-b~1'],
          },
          {
            'package-a': ['package-a', 'package-a~1'],
            'package-b': ['package-b', 'package-b~1'],
          },
        ),
      ).toEqual({
        type: 'warning',
        data: {
          packages: { 'package-b': ['package-b', 'package-b~1'] },
          text: 'Bundle removed 1 duplicate package, 1 duplicate package remaining',
        },
      });
    });

    test('should return insight when all duplicate packages are removed', () => {
      expect(
        getDuplicatePackagesInsight(
          {},
          {
            'package-a': ['package-a', 'package-a~1'],
            'package-b': ['package-b', 'package-b~1'],
          },
        ),
      ).toEqual({
        type: 'info',
        data: {
          packages: {},
          text: 'Bundle removed 2 duplicate packages',
        },
      });
    });
  });

  test('should return metric and insight', () => {
    const actual = extractModulesPackagesDuplicate(null, {
      metrics: {
        packages: {
          'package-a': {
            name: 'package-a',
            value: 50,
          },
          'package-b': {
            name: 'package-b',
            value: 10,
          },
          'package-b:package-a': {
            name: 'package-a',
            value: 10,
          },
          'package-c': {
            name: 'package-c',
            value: 30,
          },
          'org/package-d:package-c': {
            name: 'package-c',
            value: 40,
          },
          'package-c~1': {
            name: 'package-c',
            value: 40,
          },
        },
      },
    });

    expect(actual).toEqual({
      insights: {
        duplicatePackages: {
          type: 'warning',
          data: {
            'package-c': ['org/package-d:package-c', 'package-c~1', 'package-c'],
            'package-a': ['package-a', 'package-b:package-a'],
          },
        },
        duplicatePackagesV3: {
          type: 'warning',
          data: {
            text: 'Bundle contains 3 duplicate packages',
            packages: {
              'package-c': ['org/package-d:package-c', 'package-c~1', 'package-c'],
              'package-a': ['package-a', 'package-b:package-a'],
            },
          },
        },
      },
      metrics: {
        duplicatePackagesCount: {
          value: 3,
        },
      },
    });
  });

  test('should return metric and insight when baseline insights v2 data is present', () => {
    const actual = extractModulesPackagesDuplicate(
      null,
      {
        metrics: {
          packages: {
            'package-a': {
              name: 'package-a',
              value: 50,
            },
            'package-b': {
              name: 'package-b',
              value: 10,
            },
            'package-b:package-a': {
              name: 'package-a',
              value: 10,
            },
            'package-c': {
              name: 'package-c',
              value: 30,
            },
            'org/package-d:package-c': {
              name: 'package-c',
              value: 40,
            },
            'package-c~1': {
              name: 'package-c',
              value: 40,
            },
          },
        },
      },
      {
        insights: {
          webpack: {
            duplicatePackages: {
              type: 'warning',
              data: {
                'package-c': ['org/package-d:package-c', 'package-c'],
                'package-a': ['package-a', 'package-b:package-a'],
              },
            },
          },
        },
      } as any,
    );

    expect(actual).toEqual({
      insights: {
        duplicatePackages: {
          type: 'warning',
          data: {
            'package-c': ['org/package-d:package-c', 'package-c~1', 'package-c'],
            'package-a': ['package-a', 'package-b:package-a'],
          },
        },
        duplicatePackagesV3: {
          type: 'error',
          data: {
            text: 'Bundle introduced 1 duplicate package',
            packages: {
              'package-c': ['org/package-d:package-c', 'package-c~1', 'package-c'],
              'package-a': ['package-a', 'package-b:package-a'],
            },
          },
        },
      },
      metrics: {
        duplicatePackagesCount: {
          value: 3,
        },
      },
    });
  });

  describe('baseline without duplicate packages', () => {
    const currentExtractedData = {
      metrics: {
        packages: {
          'package-a': { name: 'package-a', value: 50 },
          'package-b:package-a': { name: 'package-a', value: 10 },
        },
      },
    };

    test('should return introduced insight when the baseline has modules', () => {
      const actual = extractModulesPackagesDuplicate(null, currentExtractedData, {
        insights: { webpack: {} },
        metrics: {
          webpack: { modules: { './src/index.js': { name: './src/index.js', value: 10 } } },
        },
      } as any);

      expect(actual.insights?.duplicatePackagesV3).toEqual({
        type: 'error',
        data: {
          text: 'Bundle introduced 1 duplicate package',
          packages: { 'package-a': ['package-a', 'package-b:package-a'] },
        },
      });
    });

    test('should return contains insight when the baseline is missing or empty', () => {
      const expected = {
        type: 'warning',
        data: {
          text: 'Bundle contains 1 duplicate package',
          packages: { 'package-a': ['package-a', 'package-b:package-a'] },
        },
      };

      const noBaseline = extractModulesPackagesDuplicate(null, currentExtractedData);
      expect(noBaseline.insights?.duplicatePackagesV3).toEqual(expected);

      const emptyBaseline = extractModulesPackagesDuplicate(null, currentExtractedData, {
        insights: { webpack: {} },
        metrics: { webpack: { modules: {} } },
      } as any);
      expect(emptyBaseline.insights?.duplicatePackagesV3).toEqual(expected);
    });
  });
});
