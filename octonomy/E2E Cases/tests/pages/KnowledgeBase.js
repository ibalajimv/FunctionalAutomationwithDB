class KnowledgeBaseLocators {
  constructor(page) {
    this.page = page;
  }

  L_KB_NameField = () =>
    this.page.locator("//input[@placeholder='Knowledge Base Name']");

  L_KB_NavigatonMenuButton = () =>
    this.page.locator("//p[contains(@class,'navigation-link_')][normalize-space()='Knowledge Base']");

  L_KB_SearchField = () =>
    this.page.locator("//input[@placeholder='Search']");

  L_KB_Create = () =>
    this.page.locator("//button[contains(text(), 'Create')]");

  L_KB_Filter = () =>
    this.page.locator("//button[.//p[contains(text(), 'Filter')]]");

  L_KB_Source = () =>
    this.page.locator("//p[text()='Source']");

  L_KB_NameSorting = () =>
    this.page.locator("//p[text()='NAME']");

  L_KB_DataSourceSorting = () =>
    this.page.locator("//p[text()='DATA SOURCE']");

  L_KB_CreatedSorting = () =>
    this.page.locator("//p[text()='CREATED']");

  L_KB_ActionText = () =>
    this.page.locator("//p[text()='ACTION']");

  L_KB_Status = () =>
    this.page.locator("(//p[text()='Created'])[1]");

  L_KB_ConnectorType = () =>
    this.page.locator("//input[@placeholder='Select a ConnectorType']");

  L_KB_JobType = () =>
    this.page.locator("//input[@placeholder='Select a Job Type' and @data-path='jobType']");

  L_KB_JobTypeValue = () =>
    this.page.locator("//span[text()='Full Load']");

  L_KB_FrequencyType_OneTimeSync = () =>
    this.page.locator("//input[@type='radio' and @value='One-Time Sync']");

  L_KB_SelectFolderField = () =>
    this.page.locator("//input[@placeholder='Select a Data Source' and @data-path='space']");

  L_KB_SelectFolder_Amazon_First = () =>
    this.page.locator("/html/body/div[10]/div/div/div/div/div/div[1]/div/div[1]");

  L_KB_SelectFolder_TestData = () =>
    this.page.locator("//div[@role='option' and @value='TestData_Static_md']");

  L_KB_Category = () =>
    this.page.locator("/html/body/div[1]/div/div[2]/div/div/div/div[2]/div[1]/div/div/div/div/div[3]/div/input");

  L_KB_Category_FirstValue = () =>
    this.page.locator("/html/body/div[4]/div/div/div/div/div/div[1]/div/div[1]");

  L_KB_CreateButton = () =>
    this.page.locator("/html/body/div[1]/div/div[2]/div/div/div/div[3]/div[2]/button[2]");

  L_KB_SourceSaveButton = () =>
    this.page.locator("(//button[.//span[text()='Save']])[1]");

  L_KB_ActionVerticalDotsAws = () =>
    this.page.locator("(//tr[.//img[@alt='awss3']])[1]//button[@aria-haspopup='menu']");

  L_KB_Duplicate = () =>
    this.page.locator("//div[text()='Duplicate']");

  L_KB_Delete = () =>
    this.page.locator("//button[.//div[text()='Delete']]");

  L_KB_DeleteConfirmButton = () =>
    this.page.locator("//button[@data-testid='confirm-delete']");

  L_KB_DeleteNotification = () =>
    this.page.locator("//div[contains(@class,'mantine-Notification-description') and text()='Your job has been deleted successfully.']");

  L_KB_LogDetails = () =>
    this.page.locator("//button[.//div[text()='Log Details']]");

  L_KB_LogCompleted = () =>
    this.page.locator("//p[contains(text(),'Completed')]");

  L_KB_SpecificationTab = () =>
    this.page.locator("//span[contains(@class,'mantine-Accordion-label')]//p[text()='Specification']");

  L_KB_Specification_Save = () =>
    this.page.locator("(//span[text()='Save'])[2]");

  L_KB_VectorStoreType = () =>
    this.page.locator("//input[@data-path='vectorization_vectorStoreType']");

  L_KB_VectorStore_Pgvector = () =>
    this.page.locator("//div[@value='pgvector']");

  L_KB_VectorStore_Neo4j = () =>
    this.page.locator("//div[@value='neo4j']");

  L_KB_EmbeddingProvider = () =>
    this.page.locator("//input[@data-path='vectorization_embeddingProvider']");

  L_KB_EmbeddingProvider_OpenAI = () =>
    this.page.locator("//div[@value='openai']");

  L_KB_ExtractStrategy = () =>
    this.page.locator("//input[@data-path='extract_strategy']");

  L_KB_ExtractLLMProvider = () =>
    this.page.locator("//input[@data-path='extract_llmProvider']");

  L_KB_ExtractLLMTemperature = () =>
    this.page.locator("//input[@data-path='extract_llmTemperature']");

  L_KB_ExtractLLMMaxTokens = () =>
    this.page.locator("//input[@data-path='extract_llmMaxTokens']");
}

module.exports = KnowledgeBaseLocators;