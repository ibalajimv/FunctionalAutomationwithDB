class AgentsPage {

  agentNavButton() {
      return cy.xpath("//p[contains(@class,'navigation-link_')][normalize-space()='Agents']")
  }

  agentCreateButton() {
      return cy.xpath("//button[normalize-space()='Create']")
  }

  chatBotCreateButton() {
      return cy.xpath("//div[text()='Chat Bot']")
  }

  agentNavigationButton() {
      return cy.xpath("//p[contains(@class,'navigation-link_')][normalize-space()='Agents']")
  }

  chatBotAgent() {
      return cy.xpath("//p[normalize-space()='Chat Bot Agent']")
  }

  agentNameField() {
      return cy.xpath("//input[@placeholder='Enter agent name']")
  }

  description() {
      return cy.xpath("//textarea[@placeholder='Enter agent description']")
  }

  continueButton() {
      return cy.xpath("//button[normalize-space()='Continue']")
  }

  configurationButton() {
      return cy.xpath("//div[normalize-space()='Configuration']")
  }

  selectorProvider() {
      return cy.xpath("//input[@placeholder='Provider']")
  }

  selectAnthropicClaude() {
      return cy.xpath("//div[contains(@class,'mantine-Select-option')]//span[text()='Anthropic Claude']")
  }

  selectModel() {
      return cy.xpath("//input[@placeholder='Model']")
  }

  selectClaudeHaiku45() {
      return cy.xpath("//div[contains(@class,'mantine-Select-option')]//span[text()='claude-haiku-4-5-20251001']")
  }

  inputPreviewText() {
      return cy.xpath("//textarea[@placeholder='Enter preview text']")
  }

  clickSave() {
      return cy.xpath("//button[normalize-space()='Save']")
  }

  taskNameField() {
      return cy.xpath("//input[@data-path='name']")
  }

  promptField() {
      return cy.xpath("//textarea[@data-path='description']")
  }

  saveButton() {
      return cy.xpath("//button[contains(.,'Save')]")
  }

  publishButton() {
      return cy.xpath("//button[text()='Publish']")
  }

  agentSearchField() {
      return cy.xpath("//input[@placeholder=\"Search by name or id\"]")
  }

  taskEllipsis() {
      return cy.xpath("//button[@aria-haspopup='menu']")
  }

  deleteBtn() {
      return cy.xpath("//div[text()='Delete']")
  }

  confirmBtn() {
      return cy.xpath("//p[text()='Confirm']")
  }

  confirmMessage() {
      return cy.xpath("//div[text()='Your Task has been deleted successfully.']")
  }

  clickClose() {
      return cy.xpath("//button[text()='Close']")
  }

  agentSearchInputField() {
      return cy.xpath("//input[@placeholder=\"Search by name or id\"]")
  }

  userContextLoc() {
      return cy.xpath("//label[normalize-space(.)='User Context']")
  }

  agentContextLoc() {
      return cy.xpath("//label[normalize-space(.)='Agent Context']")
  }

  addButton() {
      return cy.xpath("//button[normalize-space(.)='Add']")
  }

  fieldName() {
      return cy.xpath("//div//input[@placeholder=\"Select field name\"]")
  }

  userParameterName() {
      return cy.xpath("//div//input[@placeholder=\"Enter parameter name\"]")
  }

  popUpSave() {
      return cy.xpath("//button[normalize-space(.)='Save']")
  }

  agentParameterName() {
      return cy.xpath("//div//input[@placeholder=\"Enter agent parameter name\"]")
  }

  formatString() {
      return cy.xpath("//button[normalize-space(text())='String']")
  }

  minLength() {
      return cy.xpath("(//input[@inputmode='numeric'])[3]")
  }

  maxLength() {
      return cy.xpath("(//input[@inputmode='numeric'])[4]")
  }

  formatNumber() {
      return cy.xpath("//button[normalize-space(text())='Number']")
  }

  formatEnum() {
      return cy.xpath("//button[normalize-space(text())='Enum']")
  }

  formatRegex() {
      return cy.xpath("//button[normalize-space(text())='Regex']")
  }

  formatEnumOption1() {
      return cy.xpath("(//div//input[@placeholder=\"Enter enum option\"])[1]")
  }

  formatEnumOption2() {
      return cy.xpath("(//div//input[@placeholder=\"Enter enum option\"])[2]")
  }

  formatEnumOption3() {
      return cy.xpath("(//div//input[@placeholder=\"Enter enum option\"])[3]")
  }

  formatEnumOption4() {
      return cy.xpath("(//div//input[@placeholder=\"Enter enum option\"])[4]")
  }

  formatOptionsAdd() {
      return cy.xpath("(//button[normalize-space(text())='Add'])[2]")
  }

  userEmail() {
      return cy.xpath("//span[normalize-space()='Email']")
  }

  userName() {
      return cy.xpath("//span[normalize-space()='Name']")
  }

  userObjectId() {
      return cy.xpath("//span[normalize-space()='Custom:object_id']")
  }

  publishButton2() {
      return cy.xpath("//button[normalize-space()='Publish']")
  }

  copyChatBotURL() {
      return cy.xpath("(//img[@alt='copy'])[1]")
  }

  dashAgentName() {
      return cy.xpath("(//p[@data-line-clamp='true'])[1]")
  }

  privateAgentIndex0() {
      return cy.xpath("(//p[text()='Private'])[1]")
  }

  privatePublicToggle() {
      return cy.xpath("(//div[contains(@class,'mantine-Switch-track')])[1]")
  }

  chatBotPopUpURL() {
      return cy.xpath("//p[contains(text(), 'https://talentship.test.octonomy.ai/chat-agent/v2')]")
  }

  chatbotField() {
      return cy.xpath("//textarea[@id='oc_user_input_textarea']")
  }

  chatbotSubmit() {
      return cy.xpath("//button[contains(@style,'height: 48px')]")
  }

  replyMessage() {
      return cy.xpath("(//p[@class='messageBubble-module_oc_userName__9Li3D'])[3]")
  }

  opsAgent() {
      return cy.xpath("//p[normalize-space()='Ops Agent']")
  }

  openLiveAgent() {
      return cy.xpath("//p[normalize-space()='Open Live Agent']")
  }

  voiceAgent() {
      return cy.xpath("//p[normalize-space()='Voice Agent']")
  }

  selectAWSAnthropicClaude() {
      return cy.xpath("//div[contains(@class,'mantine-Select-option')]//span[text()='AWS Anthropic Claude']")
  }

  temperatureValue02() {
      return cy.xpath("//div[@role='slider' and contains(@aria-valuenow, '0.2')]")
  }

  maxTokens2000() {
      return cy.xpath("//div[@role='slider' and contains(@aria-valuenow, '2000')]")
  }

  dashAgentTask() {
      return cy.xpath("(//p[@data-truncate='end'])[1]")
  }

  agentPopUpClose() {
      return cy.xpath("//button[normalize-space()='Close']")
  }

  agentNameValidation() {
      return cy.xpath("//p[contains(@class, 'mantine-InputWrapper-error')]")
  }

  createAgentPopUpClose() {
      return cy.xpath("//div[contains(@class, 'csModalCloseButton')]")
  }

  language() {
      return cy.xpath("//input[@placeholder='Select Language']")
  }

  languageEnglish() {
      return cy.xpath("//div[@role='option']//span[text()='English']")
  }

  languageGerman() {
      return cy.xpath("//div[@role='option']//span[text()='German']")
  }

  languageFrench() {
      return cy.xpath("//div[@role='option']//span[text()='French']")
  }

}

module.exports = new AgentsPage();