class ConnectorsLocators {
  constructor(page) {
    this.page = page;
  }

  L_AuthMethodOption_BearerToken = () =>
    this.page.getByRole('option', { name: 'BEARER TOKEN' });

  L_AuthMethodOption_NO_AUTH = () =>
    this.page.locator("//div[@value='NO_AUTH']");

  L_AuthMethodOption_MS_APP = () =>
    this.page.locator("//div[@value='MICROSOFT_APP_CREDENTIALS']");

  L_EnterTenantid = () =>
    this.page.locator("//input[@placeholder='Tenant Id']");

  L_EnterClientid = () =>
    this.page.locator("//input[@placeholder='Enter Client ID']");

  L_EnterClientScrt = () =>
    this.page.locator("//input[@placeholder='Enter Client Secret']");

  L_Prefill_Conn_Name = () =>
    this.page.locator("//input[@value='donotdeleteqartconn']");

  L_Prefill_Conn_WebURL = () =>
    this.page.locator("//input[@value='https://quickstep.atlassian.net' and @data-disabled='true']");

  L_Prefill_Conn_Category = () =>
    this.page.locator("//input[@value='accounting']");

  L_ListTbHeader = () =>
    this.page.locator("(//table[contains(@class,'mantine-Table-table')]//tr)[1]");

  L_ViewDetailBtn = () =>
    this.page.locator("(//span[text()='View Details'])[1]");

  L_ConnectorCreateButton = () =>
    this.page.locator(".buttonStyles_button__fd6C_.buttonStyles_size-lg__skw0i.buttonStyles_filled__mV_BV");

  L_CreatedConnectorName = () =>
    this.page.locator("//p[text()='AutoConnector']");

  L_ConnectorSuccessMessage = () =>
    this.page.locator("//div[text()='Connector successfully created']");

  L_Warning = () =>
    this.page.locator(".deleteModalBody_container__KxlLK");

  L_WarningConfirmButton = () =>
    this.page.locator("//p[text()='Confirm']");

  L_AuthMethodOption_BASICAUTH = () =>
    this.page.getByRole('option', { name: 'BASIC AUTH' });

  L_ConnectorDuplicateMessage = () =>
    this.page.locator("//div[text()='The connector name already exists.']");

  L_ClickUpdate = () =>
    this.page.locator("//button[text()='Update']");

  L_ConnectorUpdateMessage = () =>
    this.page.locator("//div[text()='Connector updated successfully']");

  L_Editbutton = () =>
    this.page.locator("//div[text()='Edit']");

  ConnectorsNavTool = () =>
    this.page.locator("//p[normalize-space()='Connectors']");

  ConnectorHttpToggle = () =>
    this.page.locator("//span[normalize-space()='Http']");

  L_Agentsearchbox = () =>
    this.page.locator("//input[@placeholder='Search by name or id']");

  L_Clickelipsis3dot = () =>
    this.page.locator("//button[@aria-haspopup='menu']");

  L_ClickDeletebutton = () =>
    this.page.locator("//div[text()='Delete']");

  L_VerifyAgentDelete = () =>
    this.page.locator("//div[text()='Your Agent has been deleted successfully.']");

  L_ToolLeftNav = () =>
    this.page.locator("//p[text()='Tools']");

  L_Toolprivateclick = () =>
    this.page.locator("//span[text()='Private']");

  L_ToolSearchBar = () =>
    this.page.locator("//input[@placeholder='Search']");

  L_VerifyToolDelete = () =>
    this.page.locator("//div[text()='Your tool has been deleted successfully.']");

  L_ConnectorSearchBar = () =>
    this.page.locator("//input[@placeholder='Search']");

  L_ConnectorRemove = () =>
    this.page.locator("(//div[text()='Remove'])[1]");

  L_VerifyConnectorRemove = () =>
    this.page.locator("//p[text()='No results found']");

  L_WebURLMessage = () =>
    this.page.locator("//p[normalize-space()='Invalid URL format']");

  L_CategoryMessage = () =>
    this.page.locator("//p[normalize-space()='Please select at least one category']");

  L_AuthenticationMessage = () =>
    this.page.locator("//p[normalize-space()='Select an authentication method']");

  L_ConnectorNameMessage = () =>
    this.page.locator("//p[contains(text(),'Only alphanumeric characters')]");

  L_SearchBar = () =>
    this.page.getByRole('textbox', { name: 'Search' });

  L_ApiKey = () =>
    this.page.getByRole('textbox', { name: 'API Key' });

  L_BaseURL = () =>
    this.page.locator("//input[@data-path='baseUrl']");

  L_VerifyButton = () =>
    this.page.getByRole('button', { name: 'Verify' });

  L_SuccessMessage = () =>
    this.page.locator("//div[text()='Connector added successfully!']");

  L_NoResultFound = () =>
    this.page.locator("img[alt='Empty']");

  L_ConnectorNameField = () =>
    this.page.locator("#connector-name");

  L_CategoryField = () =>
    this.page.getByPlaceholder('Select category');

  L_CategoryDropdown = () =>
    this.page.getByRole('option', { name: 'c4c' });

  L_Username = () =>
    this.page.locator("//input[@data-path='username']");

  L_Password = () =>
    this.page.locator("//input[@type='password']");

  L_WebURLField = () =>
    this.page.locator("#web-url");

  L_AuthMethodOption_APIKEY = () =>
    this.page.getByRole('option', { name: 'API KEY' });

  L_Key = () =>
    this.page.getByRole('textbox', { name: 'Enter key' });

  L_Value = () =>
    this.page.getByRole('textbox', { name: 'Enter Value' });

  L_AuthMethodOption_ACCESS_TOKEN = () =>
    this.page.getByRole('option', { name: 'ACCESS TOKEN' });

  L_AccessToken = () =>
    this.page.getByRole('textbox', { name: 'Enter Access Token' });

  L_CreateButton = () =>
    this.page.locator("//button[text()='Create']");

  L_AuthMethodOption_PassThrough = () =>
    this.page.getByRole('option', { name: 'Pass Through' });

  L_Conn_Del_NotAllowed = () =>
    this.page.locator("//p[text()='Connector Deletion Not Allowed']");
}

module.exports = ConnectorsLocators;