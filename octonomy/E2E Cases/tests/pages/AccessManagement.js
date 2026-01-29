class AccessManagementLocators {
  constructor(page) {
    this.page = page;
  }

  L_ClickDropdownEnduserAccessRole = () =>
    this.page.locator("//div[contains(@class,'mantine-Popover-dropdown')]//p[text()='End User']");

  L_Clickconfirmbutton = () =>
    this.page.locator("//button[text()='Confirm']");

  L_VerifyaccessRestricttoastmessage = () =>
    this.page.locator("//div[@class='m_3d733a3a mantine-Notification-description']");

  L_ClickAcessManagementLeftNav = () =>
    this.page.locator("//p[contains(@class,'navigation-link_')][normalize-space()='Access Management']");

  L_VerifyAccessManagementText = () =>
    this.page.locator("//div[contains(@class,'topBar_container')]//p[1]");

  L_VerifyAllUserCardText = () =>
    this.page.locator("//div[starts-with(@class,'summary-card_buttonContainer')]//p[text()='All users']");

  L_VerifySuperAdminCardText = () =>
    this.page.locator("(//p[text()='Super Admin'])[1]");

  L_VerifyBussinessAnalystCardText = () =>
    this.page.locator("(//p[text()='Business Analyst'])[1]");

  L_VerifyEndUserCardText = () =>
    this.page.locator("(//p[text()='End User'])[1]");

  L_VerifySupervisorCardText = () =>
    this.page.locator("(//p[text()='Supervisor'])[1]");

  L_ClickFilterButton = () =>
    this.page.locator("//p[text()='Filter']");

  L_ClickFilterCheckBoxSuperAdmin = () =>
    this.page.locator("//label[normalize-space()='Super Admin']");

  L_ClickFilterCheckBoxBussinessAnalyst = () =>
    this.page.locator("//label[normalize-space()='Business Analyst']");

  L_ClickFilterCheckBoxEndUser = () =>
    this.page.locator("//label[normalize-space()='End User']");

  L_ClickFilterCheckBoxSupervisor = () =>
    this.page.locator("//label[normalize-space()='Supervisor']");

  L_FilterApply = () =>
    this.page.locator("//button[normalize-space()='Apply']");

  L_FilterCancel = () =>
    this.page.locator("//button[text()='Cancel']");

  L_FilterClearAll = () =>
    this.page.locator("//div[text()='Clear all']");

  L_VerifyActiveStatus = () =>
    this.page.locator("(//div[starts-with(@class,'status-cells_statusChip')]//p)[1]");

  L_EnterSearchText = () =>
    this.page.locator("//input[@placeholder='Search']");

  L_VerifySearchText = () =>
    this.page.locator("//p[@data-testid='name-text']");

  L_ClickUserCheckbox = () =>
    this.page.locator("//input[@type='checkbox']");

  L_ClickAcessLevelSelectFloatingDrpdwn = () =>
    this.page.locator("//input[@data-testid='access-level-select']");

  L_ClickAdminAccess = () =>
    this.page.locator("(//div[@role='option']//span)[2]");

  L_Click3Dot = () =>
    this.page.locator("//button[contains(@class,'row-cells_actionButton')]");

  L_ClickDeactivate = () =>
    this.page.locator("//span[contains(@class,'mantine-Switch-trackLabel')]");

  L_VerifyAcessDrpdwn_isDisabled = () =>
    this.page.locator("//div[contains(@class,'mantine-Popover-dropdown')]");

  L_AM_HeaderText = () =>
    this.page.locator("//p[normalize-space()='Assign and manage user roles with ease']");

  L_AgentThoughtProcess = () =>
    this.page.locator("//p[text()='Agent Thought Process']");

  L_GeneratedResponse = () =>
    this.page.locator("//p[text()='Generated Response']");

  L_LLMCompleted = () =>
    this.page.locator("(//p[text()='COMPLETED'])[1]");

  L_UserChatInput = () =>
    this.page.locator("//textarea[@id='oc_user_input_textarea']");

  L_ClickEnter = () =>
    this.page.locator("//textarea[@id='oc_user_input_textarea']/../button");

  L_ChatBotReply = () =>
    this.page.locator("(//p[contains(@class,'messageBubble-module_oc_userName')])[3]");
}

module.exports = AccessManagementLocators;