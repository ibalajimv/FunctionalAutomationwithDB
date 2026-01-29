const config = {
  default: {
    require: [
      'tests/step-definitions/AccessManagement.Steps.js',
      'tests/step-definitions/Agents.Steps.js',
      'tests/step-definitions/Database.Steps.js',
      'tests/step-definitions/Signin.Steps.js',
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

