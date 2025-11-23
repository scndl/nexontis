module.exports = {
  default: {
    requireModule: ['ts-node/register'],
    require: [
      'tests/support/hooks.ts',
      'tests/support/world.ts',
      'tests/web/**/*.steps.ts',
      'tests/api/**/*.steps.ts'
    ],
    paths: ['tests/**/*.feature'],
    parallel: 2,
    format: [
      'progress'
    ],
    formatOptions: {
      resultsDir: 'allure-results'
    }
  }
};
