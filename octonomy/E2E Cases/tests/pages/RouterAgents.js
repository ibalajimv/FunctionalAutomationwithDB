class RouterAgentLocators {
  constructor(page) {
    this.page = page;
  }

  L_Description = () =>
    this.page.locator("//textarea[@placeholder='Enter agent description']");

  L_ContinueButton = () =>
    this.page.locator("//button[normalize-space()='Continue']");

  L_TaskNameField = () =>
    this.page.locator("//input[@data-path='name']");

  L_PromptFieldinput = () =>
    this.page.locator("//textarea[@data-path='description']");

  L_SaveButton = () =>
    this.page.locator("//button[contains(.,'Save')]");

  L_Publishbutton = () =>
    this.page.locator("//button[text()='Publish']");

  L_ConfigurationButton = () =>
    this.page.locator("//div[normalize-space()='Configuration']");

  L_SelectorProvider = () =>
    this.page.locator("//input[@placeholder='Provider']");

  L_SelectAnthropicClaude = () =>
    this.page.locator("//div[contains(@class,'mantine-Select-option')]//span[text()='Anthropic Claude']");

  L_SelectModel = () =>
    this.page.locator("//input[@placeholder='Model']");

  L_SelectclaudeHaiku = () =>
    this.page.locator("//span[text()='claude-haiku-4-5-20251001']");

  L_InputPreviewText = () =>
    this.page.locator("//textarea[@placeholder='Enter preview text']");

  L_ClickAgentPickerSearchBar = () =>
    this.page.locator("//input[@placeholder='Search agents']");

  L_InputAgentPickerSearchBar = () =>
    this.page.locator("//input[@placeholder='Search agents']");

  L_SelectAgent1 = () =>
    this.page.locator("(//div[starts-with(@class,'agentPicker_')])[3]");

  L_SelectAgent2 = () =>
    this.page.locator("(//div[starts-with(@class,'agentPicker_')])[4]");

  L_SelectAgent3 = () =>
    this.page.locator("(//div[starts-with(@class,'agentPicker_')])[5]");

  L_SelectAgent4 = () =>
    this.page.locator("(//div[starts-with(@class,'agentPicker_')])[6]");

  L_AgentNameSearchBar = () =>
    this.page.locator("//input[@placeholder='Search by name or id']");

  L_ClickChatbotAgent = () =>
    this.page.locator("//p[normalize-space()='Chatbot Agent']");

  L_RA_Filter = () =>
    this.page.locator("//button[contains(@class,'buttonStyles_button')]");

  L_RA_FilterChatbot = () =>
    this.page.locator
}