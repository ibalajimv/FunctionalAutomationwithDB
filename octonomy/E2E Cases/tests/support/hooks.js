const { Before, After, BeforeAll, AfterAll, setDefaultTimeout } = require('@cucumber/cucumber');
const fs = require('fs');
const path = require('path');

setDefaultTimeout(60 * 1000);

// Store failure information
let failureReport = {
  timestamp: new Date().toISOString(),
  failures: []
};

BeforeAll(async function() {
  console.log('🚀 Starting test execution...');
  const screenshotsDir = path.join(process.cwd(), 'test-results', 'screenshots');
  const reportsDir = path.join(process.cwd(), 'reports');
  const failureReportDir = path.join(process.cwd(), 'reports', 'failures');
  fs.mkdirSync(screenshotsDir, { recursive: true });
  fs.mkdirSync(reportsDir, { recursive: true });
  fs.mkdirSync(failureReportDir, { recursive: true });
  
  // Reset failure report
  failureReport = {
    timestamp: new Date().toISOString(),
    failures: []
  };
});

Before(async function(scenario) {
  await this.initBrowser();
  console.log(`🌐 Browser initialized: ${this.browserName}`);
  
  // Store scenario info
  this.scenarioName = scenario.pickle.name;
  this.scenarioTags = scenario.pickle.tags.map(tag => tag.name);
  this.startTime = Date.now();
});

After(async function(scenario) {
  const endTime = Date.now();
  const duration = endTime - this.startTime;
  
  if (scenario.result?.status === 'FAILED') {
    const scenarioName = scenario.pickle.name;
    const sanitizedName = scenarioName.replace(/[^a-z0-9]/gi, '-').toLowerCase();
    const timestamp = Date.now();
    const screenshotName = `failed-${sanitizedName}-${timestamp}`;
    const screenshotPath = `test-results/screenshots/${screenshotName}.png`;
    
    // Take screenshot
    await this.takeScreenshot(screenshotName);
    
    // Capture error details
    const error = scenario.result.exception || scenario.result.message || 'Unknown error';
    const errorMessage = error.message || error.toString() || 'No error message available';
    const errorStack = error.stack || '';
    
    // Capture page information
    let pageUrl = 'N/A';
    let pageTitle = 'N/A';
    try {
      if (this.page) {
        pageUrl = this.page.url();
        pageTitle = await this.page.title();
      }
    } catch (e) {
      // Page might be closed
    }
    
    // Store failure information
    const failureInfo = {
      scenario: scenarioName,
      feature: scenario.gherkinDocument?.feature?.name || 'Unknown',
      tags: this.scenarioTags || [],
      error: {
        message: errorMessage,
        stack: errorStack
      },
      screenshot: screenshotPath,
      pageUrl: pageUrl,
      pageTitle: pageTitle,
      duration: duration,
      timestamp: new Date().toISOString(),
      browser: this.browserName
    };
    
    failureReport.failures.push(failureInfo);
    
    // Log failure details
    console.log('\n❌ TEST FAILED:');
    console.log(`   Scenario: ${scenarioName}`);
    console.log(`   Error: ${errorMessage}`);
    console.log(`   Screenshot: ${screenshotPath}`);
    console.log(`   Page URL: ${pageUrl}`);
    console.log(`   Duration: ${duration}ms\n`);
  } else if (scenario.result?.status === 'PASSED') {
    console.log(`✅ PASSED: ${scenario.pickle.name} (${duration}ms)`);
  }
  
  await this.closeBrowser();
  console.log('🔒 Browser closed');
});

AfterAll(async function() {
  // Save failure report
  const failureReportPath = path.join(process.cwd(), 'reports', 'failures', `failure-report-${Date.now()}.json`);
  fs.writeFileSync(failureReportPath, JSON.stringify(failureReport, null, 2));
  
  // Generate HTML failure report
  generateFailureReportHTML(failureReport);
  
  console.log('\n📊 Test execution completed');
  if (failureReport.failures.length > 0) {
    console.log(`❌ ${failureReport.failures.length} test(s) failed`);
    console.log(`📄 Failure report: reports/failures/failure-report.html`);
  } else {
    console.log('✅ All tests passed!');
  }
});

function escapeHtml(text) {
  if (!text) return '';
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return String(text).replace(/[&<>"']/g, m => map[m]);
}

function generateFailureReportHTML(failureReport) {
  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Test Failure Report</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            background: #f5f5f5;
            padding: 20px;
            color: #333;
        }
        .container {
            max-width: 1200px;
            margin: 0 auto;
            background: white;
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            overflow: hidden;
        }
        .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 30px;
            text-align: center;
        }
        .header h1 { font-size: 28px; margin-bottom: 10px; }
        .header .meta {
            opacity: 0.9;
            font-size: 14px;
        }
        .summary {
            padding: 20px;
            background: #fff3cd;
            border-left: 4px solid #ffc107;
            margin: 20px;
            border-radius: 4px;
        }
        .summary h2 {
            color: #856404;
            margin-bottom: 10px;
        }
        .summary .stats {
            display: flex;
            gap: 30px;
            margin-top: 15px;
        }
        .summary .stat {
            text-align: center;
        }
        .summary .stat .number {
            font-size: 32px;
            font-weight: bold;
            color: #dc3545;
        }
        .summary .stat .label {
            font-size: 12px;
            color: #856404;
            text-transform: uppercase;
        }
        .failures {
            padding: 20px;
        }
        .failure-card {
            border: 1px solid #e0e0e0;
            border-radius: 8px;
            margin-bottom: 20px;
            overflow: hidden;
            transition: box-shadow 0.3s;
        }
        .failure-card:hover {
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        }
        .failure-header {
            background: #fee;
            padding: 15px 20px;
            border-bottom: 1px solid #e0e0e0;
            cursor: pointer;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .failure-header:hover {
            background: #fdd;
        }
        .failure-title {
            font-size: 18px;
            font-weight: 600;
            color: #c33;
        }
        .failure-meta {
            font-size: 12px;
            color: #666;
            margin-top: 5px;
        }
        .failure-content {
            padding: 20px;
            display: none;
        }
        .failure-content.active {
            display: block;
        }
        .error-section {
            background: #fff5f5;
            border-left: 4px solid #dc3545;
            padding: 15px;
            margin-bottom: 15px;
            border-radius: 4px;
        }
        .error-section h3 {
            color: #dc3545;
            margin-bottom: 10px;
            font-size: 16px;
        }
        .error-message {
            font-family: 'Courier New', monospace;
            background: #fff;
            padding: 10px;
            border-radius: 4px;
            color: #c33;
            white-space: pre-wrap;
            word-break: break-word;
            margin-bottom: 10px;
        }
        .error-stack {
            font-family: 'Courier New', monospace;
            background: #f8f8f8;
            padding: 10px;
            border-radius: 4px;
            font-size: 12px;
            color: #666;
            white-space: pre-wrap;
            word-break: break-word;
            max-height: 200px;
            overflow-y: auto;
        }
        .screenshot-section {
            margin-top: 15px;
        }
        .screenshot-section h3 {
            color: #333;
            margin-bottom: 10px;
            font-size: 16px;
        }
        .screenshot-container {
            border: 1px solid #e0e0e0;
            border-radius: 4px;
            overflow: hidden;
            background: #f8f8f8;
        }
        .screenshot-container img {
            width: 100%;
            height: auto;
            display: block;
        }
        .info-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 15px;
            margin-top: 15px;
        }
        .info-item {
            background: #f8f9fa;
            padding: 10px;
            border-radius: 4px;
        }
        .info-item .label {
            font-size: 12px;
            color: #666;
            text-transform: uppercase;
            margin-bottom: 5px;
        }
        .info-item .value {
            font-size: 14px;
            color: #333;
            word-break: break-word;
        }
        .toggle-icon {
            font-size: 20px;
            transition: transform 0.3s;
        }
        .toggle-icon.active {
            transform: rotate(180deg);
        }
        .no-failures {
            text-align: center;
            padding: 60px 20px;
            color: #28a745;
        }
        .no-failures .icon {
            font-size: 64px;
            margin-bottom: 20px;
        }
        .tag {
            display: inline-block;
            background: #667eea;
            color: white;
            padding: 2px 8px;
            border-radius: 12px;
            font-size: 11px;
            margin-right: 5px;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🧪 Test Failure Report</h1>
            <div class="meta">
                Generated: ${new Date(failureReport.timestamp).toLocaleString()}
            </div>
        </div>
        
        ${failureReport.failures.length === 0 ? `
        <div class="no-failures">
            <div class="icon">✅</div>
            <h2>All Tests Passed!</h2>
            <p>No failures to report.</p>
        </div>
        ` : `
        <div class="summary">
            <h2>📊 Summary</h2>
            <div class="stats">
                <div class="stat">
                    <div class="number">${failureReport.failures.length}</div>
                    <div class="label">Failed Tests</div>
                </div>
            </div>
        </div>
        
        <div class="failures">
            ${failureReport.failures.map((failure, index) => `
            <div class="failure-card">
                <div class="failure-header" onclick="toggleFailure(${index})">
                    <div>
                        <div class="failure-title">${index + 1}. ${escapeHtml(failure.scenario)}</div>
                        <div class="failure-meta">
                            Feature: ${escapeHtml(failure.feature)} | 
                            Duration: ${failure.duration}ms | 
                            Browser: ${failure.browser}
                            ${failure.tags.length > 0 ? ' | Tags: ' + failure.tags.map(t => `<span class="tag">${escapeHtml(t)}</span>`).join(' ') : ''}
                        </div>
                    </div>
                    <span class="toggle-icon" id="icon-${index}">▼</span>
                </div>
                <div class="failure-content" id="content-${index}">
                    <div class="error-section">
                        <h3>❌ Error Message</h3>
                        <div class="error-message">${escapeHtml(failure.error.message)}</div>
                        ${failure.error.stack ? `
                        <details>
                            <summary style="cursor: pointer; color: #666; margin-top: 10px;">Show Stack Trace</summary>
                            <div class="error-stack">${escapeHtml(failure.error.stack)}</div>
                        </details>
                        ` : ''}
                    </div>
                    
                    <div class="info-grid">
                        <div class="info-item">
                            <div class="label">Page URL</div>
                            <div class="value">${escapeHtml(failure.pageUrl)}</div>
                        </div>
                        <div class="info-item">
                            <div class="label">Page Title</div>
                            <div class="value">${escapeHtml(failure.pageTitle)}</div>
                        </div>
                        <div class="info-item">
                            <div class="label">Timestamp</div>
                            <div class="value">${new Date(failure.timestamp).toLocaleString()}</div>
                        </div>
                        <div class="info-item">
                            <div class="label">Duration</div>
                            <div class="value">${failure.duration}ms</div>
                        </div>
                    </div>
                    
                    ${failure.screenshot ? `
                    <div class="screenshot-section">
                        <h3>📸 Screenshot</h3>
                        <div class="screenshot-container">
                            <img src="${failure.screenshot}" alt="Screenshot of failed test" 
                                 onclick="window.open('${failure.screenshot}', '_blank')" 
                                 style="cursor: pointer;" />
                        </div>
                    </div>
                    ` : ''}
                </div>
            </div>
            `).join('')}
        </div>
        `}
    </div>
    
    <script>
        function toggleFailure(index) {
            const content = document.getElementById('content-' + index);
            const icon = document.getElementById('icon-' + index);
            content.classList.toggle('active');
            icon.classList.toggle('active');
        }
        
        function escapeHtml(text) {
            const div = document.createElement('div');
            div.textContent = text;
            return div.innerHTML;
        }
    </script>
</body>
</html>
  `;
  
  const htmlPath = path.join(process.cwd(), 'reports', 'failures', 'failure-report.html');
  fs.writeFileSync(htmlPath, html);
}
