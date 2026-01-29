# Test Reporting & Failure Analysis Guide

This guide explains how to view and analyze test failures with screenshots and detailed error information.

## 📊 Report Types

### 1. Failure Report (HTML)
**Location:** `reports/failures/failure-report.html`

This is the main report that shows:
- ✅ All failed test scenarios
- 📸 Screenshots for each failure
- ❌ Error messages and stack traces
- 🔍 Page URL and title at time of failure
- ⏱️ Test duration
- 🏷️ Tags and metadata

**Features:**
- Click on any failure card to expand and see details
- Click on screenshots to view full size
- Collapsible sections for easy navigation
- Color-coded for quick identification

### 2. Cucumber HTML Report
**Location:** `reports/cucumber_report.html`

Standard Cucumber report with:
- Test execution summary
- Pass/fail status
- Step-by-step execution details

### 3. JSON Reports
**Location:** `reports/cucumber_report.json`

Machine-readable format for:
- CI/CD integration
- Custom report generation
- Data analysis

## 🚀 Running Tests with Reports

### Run tests and generate reports:

```bash
# Run Agents feature tests
npm run test:agents

# Run all tests
npm run test:all

# Run tests and generate enhanced report
npm run test:agents:report

# Generate report only (after tests have run)
npm run report
```

## 📸 Screenshot Location

Screenshots are automatically saved to:
- **Directory:** `test-results/screenshots/`
- **Naming:** `failed-{scenario-name}-{timestamp}.png`

## 🔍 Understanding Failure Reports

### Failure Information Captured:

1. **Scenario Name** - The test scenario that failed
2. **Feature** - Which feature file the scenario belongs to
3. **Error Message** - The main error that caused the failure
4. **Stack Trace** - Full error stack (click "Show Stack Trace" to view)
5. **Screenshot** - Visual capture of the page at failure time
6. **Page URL** - The URL the browser was on when it failed
7. **Page Title** - The page title at failure time
8. **Duration** - How long the test took to fail
9. **Browser** - Which browser was used
10. **Tags** - Any tags associated with the scenario

## 📋 Example Failure Report Structure

```
🧪 Test Failure Report
├── Summary
│   └── Total Failures: 2
└── Failures
    ├── Failure 1: Navigate to Agents page
    │   ├── Error Message: "Element not found"
    │   ├── Stack Trace: [expandable]
    │   ├── Screenshot: [clickable image]
    │   ├── Page URL: https://example.com/agents
    │   └── Duration: 5000ms
    └── Failure 2: Create agent validation
        ├── Error Message: "Timeout waiting for element"
        └── ...
```

## 🛠️ Troubleshooting Failed Tests

### Step 1: Open the Failure Report
```bash
open reports/failures/failure-report.html
```

### Step 2: Analyze the Failure
1. **Check the Error Message** - Understand what went wrong
2. **View the Screenshot** - See what the page looked like
3. **Check Page URL** - Verify you were on the correct page
4. **Review Stack Trace** - Find the exact line that failed

### Step 3: Common Failure Reasons

1. **Element Not Found**
   - Element selector might be incorrect
   - Element might not be visible yet (timing issue)
   - Page might have changed

2. **Timeout Errors**
   - Page loading too slowly
   - Network issues
   - Element taking too long to appear

3. **Assertion Failures**
   - Expected value doesn't match actual value
   - Check the error message for details

## 📈 Best Practices

1. **Always check screenshots first** - They show the exact state when failure occurred
2. **Review error messages** - They often contain the root cause
3. **Check page URL** - Ensure you're on the expected page
4. **Compare with passing tests** - See what's different
5. **Check timing** - Some failures are due to timing issues

## 🔧 Configuration

### Screenshot Settings
Screenshots are configured in `tests/support/world.js`:
- Full page screenshots enabled
- Saved with timestamp for uniqueness

### Report Generation
Reports are automatically generated after test execution. You can also manually generate:
```bash
npm run report
```

## 📁 Report Files Structure

```
reports/
├── cucumber_report.html          # Standard Cucumber report
├── cucumber_report.json          # JSON format report
└── failures/
    ├── failure-report.html      # Enhanced failure report (main)
    └── failure-report-{timestamp}.json  # Failure data
```

## 🎯 Quick Access

After running tests, you can:
1. Open the failure report: `open reports/failures/failure-report.html`
2. View screenshots: `open test-results/screenshots/`
3. Check JSON data: `cat reports/failures/failure-report-*.json`

## 💡 Tips

- Screenshots are clickable - click to view full size
- Failure cards are collapsible - click header to expand/collapse
- Stack traces are hidden by default - click "Show Stack Trace" to view
- Reports are generated automatically after each test run
- Each test run creates a new timestamped failure report

