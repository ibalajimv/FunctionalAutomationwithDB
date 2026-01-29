class AgentsPage {
  constructor(page) {
    this.page = page;
  }

  agentNavButton() {
    return this.page.locator('button[data-testid="nav-agent"]');
  }

  agentCreateButton() {
    return this.page.locator('//button[normalize-space(text())="Create"]');
  }

  chatBotCreateButton() {
    return this.page.locator('div', { hasText: 'Chat Bot' });
  }

  chatBotAgent() {
    return this.page.locator('p', { hasText: 'Chat Bot Agent' });
  }

  opsAgent() {
    return this.page.locator('p', { hasText: 'Ops Agent' });
  }

  openLiveAgent() {
    return this.page.locator('p', { hasText: 'Open Live Agent' });
  }

  agentNameField() {
    return this.page.locator('input[placeholder="Enter agent name"]');
  }

  description() {
    return this.page.locator('textarea[placeholder="Enter agent description"]');
  }

  continueButton() {
    return this.page.locator('button:has-text("Continue")');
  }

  configurationButton() {
    return this.page.locator('div:has-text("Configuration")');
  }

  selectorProvider() {
    return this.page.locator('input[placeholder="Provider"]');
  }

  selectAnthropicClaude() {
    return this.page.locator('div.mantine-Select-option:has-text("Anthropic Claude")');
  }

  selectModel() {
    return this.page.locator('input[placeholder="Model"]');
  }

  selectClaudeHaiku45() {
    return this.page.locator('div.mantine-Select-option:has-text("claude-haiku-4-5-20251001")');
  }

  temperatureValue02() {
    return this.page.locator('div[role="slider"][aria-valuenow="0.2"]');
  }

  maxTokens2000() {
    return this.page.locator('div[role="slider"][aria-valuenow="2000"]');
  }

  agentSearchField() {
    return this.page.locator('input[placeholder="Search by name or id"]');
  }

  dashAgentName() {
    return this.page.locator('p[data-line-clamp="true"]').first();
  }

  privateAgentIndex0() {
    return this.page.locator('p:text-is("Private")').first();
  }

  privatePublicToggle() {
    return this.page.locator('.mantine-Switch-track').first();
  }

  userContextLoc() {
    return this.page.locator('label:has-text("User Context")');
  }

  agentContextLoc() {
    return this.page.locator('label:has-text("Agent Context")');
  }

  addButton() {
    return this.page.locator('button:has-text("Add")').first();
  }

  fieldName() {
    return this.page.locator('input[placeholder="Select field name"]');
  }

  userParameterName() {
    return this.page.locator('input[placeholder="Enter parameter name"]');
  }

  formatString() {
    return this.page.locator('button:text-is("String")');
  }

  formatNumber() {
    return this.page.locator('button:text-is("Number")');
  }

  clickSave() {
    return this.page.locator('button:text-is("Save")');
  }

  saveButton() {
    return this.page.locator('button:has-text("Save")');
  }

  publishButton() {
    return this.page.locator('button:text-is("Publish")');
  }

  taskEllipsis() {
    return this.page.locator('button[aria-haspopup="menu"]');
  }

  deleteBtn() {
    return this.page.locator('div:text-is("Delete")');
  }

  confirmBtn() {
    return this.page.locator('p:text-is("Confirm")');
  }

  agentNameValidation() {
    return this.page.locator('.mantine-InputWrapper-error');
  }

  confirmMessage() {
    return this.page.locator('div:text-is("Your Task has been deleted successfully.")');
  }

  taskNameField() {
    return this.page.locator('input[placeholder*="task name"], input[placeholder*="Task name"]');
  }

  promptField() {
    return this.page.locator('textarea[placeholder*="prompt"], textarea[placeholder*="Prompt"]');
  }

  inputPreviewText() {
    return this.page.locator('input[placeholder*="preview"], input[placeholder*="Preview"]');
  }

  chatBotPopUpURL() {
    return this.page.locator('a[href*="chatbot"], button:has-text("Open"), a:has-text("URL")');
  }

  chatbotField() {
    return {
      locator: this.page.locator('input[type="text"], textarea'),
      selector: 'input[type="text"], textarea'
    };
  }

  chatbotSubmit() {
    return {
      selector: 'button[type="submit"], button:has-text("Send"), button:has-text("Submit")'
    };
  }

  replyMessage() {
    return {
      selector: '[class*="message"], [class*="reply"], [class*="response"], div:has-text("Hi")'
    };
  }
}

module.exports = AgentsPage;