class ConversationsLocators {
  constructor(page) {
    this.page = page;
  }

  L_FindAgent = () =>
    this.page.locator("(//p[normalize-space()='Email agent'])[2]");

  L_FindConversationHistoryIcon = () =>
    this.page.locator("(//td//button)[1]");

  L_ClickConvLeftNav = () =>
    this.page.locator("//p[contains(@class,'navigation-link_')][normalize-space()='Conversations']");

  L_AgentInfilter = () =>
    this.page.locator("//span[normalize-space()='Agent']");

  L_FilterSearchBar = () =>
    this.page.locator("//div[contains(@class,'mantine-MultiSelect')]//input[@placeholder='Search']");

  L_AgentInDropdown = () =>
    this.page.locator("(//div[@role='option' and contains(@class,'mantine-MultiSelect-option')])[1]");

  L_ApplyButton = () =>
    this.page.locator("//button[normalize-space()='Apply']");

  L_FilteredAgentName = () =>
    this.page.locator("//table//td//p[normalize-space(text())='New BB Agent']");

  L_Agentname01 = () =>
    this.page.locator("//tbody/tr[2]/td[3]//p[1]");

  L_Fromdate01 = () =>
    this.page.locator("//p[normalize-space()='17/10/2025 10:45 AM']");

  L_Todate01 = () =>
    this.page.locator("//p[normalize-space()='26/10/2025 07:11 PM']");

  L_AnonymousUserInlist = () =>
    this.page.locator("//tbody/tr[1]//p[normalize-space()='Anonymous user']");

  L_Accessibility = () =>
    this.page.locator("//label[@for]//span[contains(@class,'mantine-Switch-track')]");

  L_Expand = () =>
    this.page.locator("//button[.//svg[contains(@class,'tabler-icon-arrows-diagonal')]]");

  L_ConversationTimestamp_English = () =>
    this.page.locator("//p[text()='5:28 AM']");

  L_ConversationTimestamp_German01 = () =>
    this.page.locator("//p[text()='04:22 PM']");

  L_DateInFilter = () =>
    this.page.locator("//span[normalize-space()='Date']");

  L_Fromdate = () =>
    this.page.locator("//label[normalize-space()='From']/following::input[1]");

  L_Todate = () =>
    this.page.locator("//label[normalize-space()='To']/following::input[1]");

  L_FeedbackInFilter = () =>
    this.page.locator("//span[normalize-space()='User Feedback']");

  L_Anyratedfeedback = () =>
    this.page.locator("//label[normalize-space()='Any rated']");

  L_Noresultfound = () =>
    this.page.locator("//img[@alt='Empty']");

  L_FindAgent01 = () =>
    this.page.locator("//table//td//p[normalize-space()='TestSep3']");

  L_Filter = () =>
    this.page.locator("//button[contains(.,'Filter')]");

  L_FindConversations = () =>
    this.page.locator("//button[contains(.,'Conversations')]");

  L_ConversationTitle = () =>
    this.page.locator("//p[normalize-space()='All your past Conversations in one view']");

  L_SearchBar = () =>
    this.page.locator("//input[@placeholder='Search']");

  L_Title = () =>
    this.page.locator("//p[normalize-space()='TITLE']");

  L_DateAndSorting = () =>
    this.page.locator("(//button[contains(@class,'mantine-focus-auto')]//div)[1]");

  L_AgentAndSorting = () =>
    this.page.locator("(//button[contains(@class,'mantine-focus-auto')]//div)[2]");

  L_UserAndSorting = () =>
    this.page.locator("(//button[contains(@class,'mantine-focus-auto')]//div)[3]");

  L_MenuIcon = () =>
    this.page.locator("(//td[contains(@class,'mantine-Table-td')]//button)[2]");

  L_SearchedUsernameDisplay = () =>
    this.page.locator("(//p[text()='Kapil Karunakaran']/following-sibling::p)[1]");

  L_FilterBy = () =>
    this.page.locator("//p[contains(@class,'filterPopover_filterName')]");

  L_AgentInFilterBy = () =>
    this.page.locator("//span[normalize-space()='Agent']");

  L_AgentCheckboxInFilterBy = () =>
    this.page.locator("(//label[contains(@class,'mantine-Checkbox-label')]//span)[1]");

  L_AgentSearchbarInFilterBy = () =>
    this.page.locator("(//input[@placeholder='Search'])[2]");

  L_ConversationHistoryText = () =>
    this.page.locator("//p[normalize-space()='Conversation History']");

  L_PromptNameWithTimestamp = () =>
    this.page.locator("div[id^='mantine-'] > div:nth-of-type(2) > div");

  L_AgentNamewithTimestamp = () =>
    this.page.locator("div[id^='mantine-'] > div:nth-of-type(4) > div");

  L_CopyURL = () =>
    this.page.locator("//button[normalize-space()='Copy URL']");

  L_ExpandIcon = () =>
    this.page.locator("(//button[normalize-space()='Copy URL']/following-sibling::button)[1]");

  L_CloseIcon = () =>
    this.page.locator("(//button[normalize-space()='Copy URL']/following-sibling::button)[2]");

  L_CopiedURL = () =>
    this.page.locator("//button[normalize-space()='URL Copied']");

  L_FindPublicAgent = () =>
    this.page.locator("(//div[contains(@class,'agentNameCell_nameHoverContainer')]//p)[1]");

  L_FindPrivateAgent = () =>
    this.page.locator("(//div[contains(@class,'agentNameCell_nameHoverContainer')]//p)[1]");

  L_EnterUsername1 = () =>
    this.page.locator("//p[normalize-space()='NIVEDHA THIRAVIDA SELVAM']");

  L_EnterUsername2 = () =>
    this.page.locator("//p[normalize-space()='Shahitha Begam SIrajudeen']");

  L_VerifyPromptText = () =>
    this.page.locator("//p[contains(@class,'chatMessage_userName')]");

  L_Verifyusername1 = () =>
    this.page.locator("(//div[@data-testid='name-cell-group']//p)[1]");

  L_VerifyNoConversationFound = () =>
    this.page.locator("//p[text()='No results found']");

  L_Agentcheckbox = () =>
    this.page.locator("//input[contains(@id,'mantine-')]");
}

module.exports = ConversationsLocators;