const config = {
  default: {
    require: [
      'tests/step-definitions/**/*.js',
      'tests/support/**/*.js'
    ],
    paths: ['tests/features/**/*.feature'],
    format: [
      'progress',
      'json:reports/cucumber_report.json',
      'html:reports/cucumber_report.html'
    ],
    formatOptions: {
      snippetInterface: 'async-await'
    },
    worldParameters: {
      browser: process.env.BROWSER || 'chromium'
    }
  }
};

module.exports = config;

