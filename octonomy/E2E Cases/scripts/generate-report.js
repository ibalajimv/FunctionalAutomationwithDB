#!/usr/bin/env node

/**
 * Generate enhanced HTML report with screenshots
 * Run this after test execution to generate a comprehensive report
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const reportsDir = path.join(process.cwd(), 'reports');
const cucumberReportJson = path.join(reportsDir, 'cucumber_report.json');
const failuresDir = path.join(reportsDir, 'failures');

// Check if cucumber-html-reporter is available
try {
  const reporter = require('cucumber-html-reporter');
  
  const options = {
    theme: 'bootstrap',
    jsonFile: cucumberReportJson,
    output: path.join(reportsDir, 'cucumber_report.html'),
    reportSuiteAsScenarios: true,
    launchReport: false,
    metadata: {
      'Test Environment': process.env.TEST_ENV || 'Test',
      'Browser': process.env.BROWSER || 'Chrome',
      'Platform': process.platform,
      'Executed': new Date().toLocaleString()
    },
    screenshots: {
      enabled: true,
      path: 'test-results/screenshots'
    }
  };
  
  reporter.generate(options);
  console.log('✅ Enhanced HTML report generated: reports/cucumber_report.html');
  
} catch (error) {
  console.log('⚠️  cucumber-html-reporter not found, using basic report');
}

// Generate failure summary
const failureReports = fs.existsSync(failuresDir) 
  ? fs.readdirSync(failuresDir)
      .filter(file => file.startsWith('failure-report-') && file.endsWith('.json'))
      .map(file => {
        const content = fs.readFileSync(path.join(failuresDir, file), 'utf8');
        return JSON.parse(content);
      })
  : [];

if (failureReports.length > 0) {
  const latestReport = failureReports[failureReports.length - 1];
  console.log(`\n📊 Failure Summary:`);
  console.log(`   Total Failures: ${latestReport.failures.length}`);
  latestReport.failures.forEach((failure, index) => {
    console.log(`   ${index + 1}. ${failure.scenario}`);
    console.log(`      Error: ${failure.error.message.substring(0, 100)}...`);
  });
  console.log(`\n📄 Detailed report: reports/failures/failure-report.html\n`);
}

