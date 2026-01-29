class ToolsPage {
  constructor(page) {
    this.page = page;
  }

  l_NewClickTools() {
    return this.page.locator("/html/body/div[1]/div/div[1]/nav/div[1]/div[2]/div/div/div[3]/button/div");
  }

  l_searchBar() {
    return this.page.locator("//input[@placeholder='Search']");
  }

  l_ellipsis() {
    return this.page.locator("(//button[@aria-haspopup='menu'])[2]");
  }

  l_Deletebtn() {
    return this.page.locator("//div[text()='Delete']");
  }

  l_Connfirmbtn() {
    return this.page.locator("//p[text()='Confirm']");
  }

  l_Confirmmessage() {
    return this.page.locator("//div[text()='Your tool has been deleted successfully.']");
  }

  l_enterEndpathurl() {
    return this.page.locator("//input[@placeholder='Enter endpoint path (e.g. /path/to/resource?param=value)...']");
  }

  l_click_Param_Desc() {
    return this.page.locator("//textarea[@placeholder='Description']");
  }

  l_Click_tools_LeftNav() {
    return this.page.locator("//p[contains(@class,'navigation-link_')][normalize-space()='Tools']");
  }

  l_Click_tools_privateTab() {
    return this.page.locator("//span[text()='Private']");
  }

  l_Click_tool_createbtn() {
    return this.page.locator("//button[text()='Create']");
  }

  l_enterToolName() {
    return this.page.locator("//input[@data-path='name']");
  }

  l_enterToolDescription() {
    return this.page.locator("//textarea[@data-path='description']");
  }

  l_Click_stdConn_Radiobtn() {
    return this.page.locator("//input[@value='standard']");
  }

  l_Click_choose_Conn_Drpdwn() {
    return this.page.locator("//p[text()='Choose Connector']");
  }

  l_enter_Conn_name_search() {
    return this.page.locator("//p[text()='Select Connectors']//following::input[@placeholder='Search']");
  }

  l_select_Conn_drpdwn() {
    return this.page.locator("(//div[@role='presentation']//p)[2]");
  }

  l_clickContinueBtn() {
    return this.page.locator("//button[text()='Continue']");
  }

  l_click_Http_method_drpdwn() {
    return this.page.locator("//p[text()='Method']");
  }

  l_select_GET_call() {
    return this.page.locator("(//div[text()='GET'])[1]");
  }

  l_select_POST_call() {
    return this.page.locator("//div[text()='POST']");
  }

  l_select_PUT_call() {
    return this.page.locator("//div[text()='PUT']");
  }

  l_select_PATCH_call() {
    return this.page.locator("//div[text()='PATCH']");
  }

  l_select_DELETE_call() {
    return this.page.locator("//div[text()='DELETE']");
  }

  l_Click_addnew_ParameterBtn() {
    return this.page.locator("//button[text()='Add New Parameter']");
  }

  l_Clickbackbutton() {
    return this.page.locator("//button[text()='Back']");
  }

  l_EndPointUrl() {
    return this.page.locator("(//p[contains(@class,'endpointViewText')])[1]");
  }

  l_ClickContentTypeDrpDwn() {
    return this.page.locator("//p[text()='Content Type']");
  }

  l_SelectFormDataContentType() {
    return this.page.locator("//div[text()='FORM-DATA']");
  }

  l_SelectJsonContentType() {
    return this.page.locator("//div[text()='JSON']");
  }

  l_ClickAddFormData() {
    return this.page.locator("//button[text()='Add Form Data']");
  }

  l_EnterFormDataKey() {
    return this.page.locator("//input[@placeholder='Enter key']");
  }

  l_FormDataInputDrpdownText() {
    return this.page.locator("//input[@id='mantine-60yzdplc5']");
  }

  l_FormDataInputDrpdownFile() {
    return this.page.locator("//span[text()='file']");
  }

  l_EnterFormDataValue() {
    return this.page.locator("//input[@placeholder='Enter value']");
  }

  l_ClickFormDataActionRight() {
    return this.page.locator("//button[contains(@class,'actionCheckIcon')]");
  }

  l_ClickFormDataActionCancel() {
    return this.page.locator("(//*[name()='svg'][contains(@class,'tabler-icon-x')])[2]");
  }

  l_enter_Param_Key() {
    return this.page.locator("//input[@placeholder='Parameter key']");
  }

  l_click_Param_TypeDrpdwn() {
    return this.page.locator("//input[@placeholder='Select type']");
  }

  l_select_Param_Type_String() {
    return this.page.locator("//span[text()='string']");
  }

  l_select_Param_Type_Boolean() {
    return this.page.locator("//span[text()='boolean']");
  }

  l_select_Param_Type_Number() {
    return this.page.locator("//span[text()='number']");
  }

  l_select_Param_Type_Object() {
    return this.page.locator("//span[text()='object']");
  }

  l_select_Param_Type_Array() {
    return this.page.locator("//span[text()='array']");
  }

  l_Click_required_Param_radio_Btn() {
    return this.page.locator("(//label[text()='Yes']//preceding::input[@type='checkbox'])[2]");
  }

  l_Select_location_Param_drpdwn() {
    return this.page.locator("//input[@placeholder='Select location']");
  }

  l_Select_location_Param_drpdwn_path() {
    return this.page.locator("//span[text()='path']");
  }

  l_Select_location_Param_drpdwn_body() {
    return this.page.locator("//span[text()='body']");
  }

  l_Select_location_Param_drpdwn_query() {
    return this.page.locator("//span[text()='query']");
  }

  l_enterParamDefaultValue() {
    return this.page.locator("//input[@placeholder='Default value']");
  }

  l_enterParam_Description() {
    return this.page.locator("//textarea[@placeholder='Description']");
  }

  l_clickValidation_Add() {
    return this.page.locator("//button[text()='Add']");
  }

  l_enterMin_length() {
    return this.page.locator("//label[text()='Min Length']//..//input");
  }

  l_enterMax_length() {
    return this.page.locator("//label[text()='Max Length']//..//input");
  }

  l_clickRegex() {
    return this.page.locator("//button[text()='Regex']");
  }

  l_enterRegexValue() {
    return this.page.locator("//label[text()='Regex Value']//..//input");
  }

  l_clickEmail() {
    return this.page.locator("//button[text()='Email']");
  }

  l_clickURL() {
    return this.page.locator("//button[text()='URL']");
  }

  l_clickEnum() {
    return this.page.locator("//button[text()='Enum']");
  }

  l_enterEnumOption() {
    return this.page.locator("//input[@placeholder='Enter enum option']");
  }

  l_addEnumvalue() {
    return this.page.locator("//button[text()='Add']");
  }

  l_clickSaveButton() {
    return this.page.locator("//button[text()='Save & Continue']");
  }

  l_ClickViewDetails() {
    return this.page.locator("//button[text()='View Details']");
  }

  l_SuccessToolCreated() {
    return this.page.locator("//p[text()='Success! Tools have been Created.']");
  }

  l_ClickSaveOnly() {
    return this.page.locator("//button[text()='Save']");
  }

  l_AssertNoResultsFound() {
    return this.page.locator("//p[text()='No results found']");
  }
}

module.exports = ToolsPage;