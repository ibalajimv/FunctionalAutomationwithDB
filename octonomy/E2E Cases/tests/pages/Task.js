class TasksSelectors {

  sharedConnectorChatwoot() {
    return "(//p[@class='mantine-focus-auto my-r5q32f toolPicker_connectorText__VOi_e m_b6d8b162 mantine-Text-root'][normalize-space()='Chatwoot'])[1]";
  }

  selectFirstToolShared() {
    return "(//p[normalize-space()='fetchUserDetails@cha...'])[1]";
  }

  taskExistsAlert() {
    return "//div[@class='m_3d733a3a mantine-Notification-description']";
  }

  maximizeTaskModal() {
    return "(//*[name()='svg'][@class='tabler-icon tabler-icon-arrows-diagonal '])[1]";
  }

  closeTaskModal() {
    return "(//*[name()='svg'][@class='tabler-icon tabler-icon-x '])[1]";
  }

  taskAttachFile() {
    return "//input[@type='file']";
  }

  taskAddKnowledgeBase() {
    return "(//button[normalize-space()='Add knowledge base'])[1]";
  }

  taskKBDropdown() {
    return "(//div[@class='taskForm_taskDropdown__lNpVC m_8fb7ebe7 mantine-Input-input mantine-PillsInput-input'])[1]";
  }

  taskKBSelectFromDropdown() {
    return "(//div[@role='listbox']//span)[1]";
  }

  taskKbTopK() {
    return "//input[@inputmode='numeric']";
  }

  taskLlmStrategy() {
    return "//div[@class='m_6c018570 mantine-Input-wrapper mantine-Select-wrapper']";
  }

  taskLlmStrategyDropdownSelect() {
    return "getByRole('option', { name: 'Text' })";
  }

  toolPickerConnectorSelector() {
    return "//img[@alt='arrow']";
  }

  taskEllipsis() {
    return "//button[@aria-haspopup='menu']";
  }

  deleteButton() {
    return "//div[text()='Delete']";
  }

  confirmButton() {
    return "//p[text()='Confirm']";
  }

  confirmDeleteMessage() {
    return "//div[text()='Your Task has been deleted successfully.']";
  }

  toolPickerSelectTools() {
    return "(//span[normalize-space(text())='Http']/following::input)[2]";
  }

  taskKbSave() {
    return "(//button[normalize-space()='Save'])[1]";
  }

  taskKbError() {
    return "(//p[@class='mantine-focus-auto my-r5q32f taskForm_errorText__qdEtB m_b6d8b162 mantine-Text-root'])[1]";
  }

  taskKbEllipsis() {
    return "//button[@aria-haspopup='menu']/span";
  }

  taskKbEdit() {
    return "(//button[@role='menuitem'])[1]";
  }

  taskKbDelete() {
    return "(//button[@role='menuitem'])[2]";
  }

  removeFile() {
    return "(//button[contains(@class,'mantine-CloseButton-root')])[1]";
  }

  inputConnector() {
    return "(//p[normalize-space(text())='Select Connectors']/following::input)[1]";
  }

  inputTool() {
    return "(//p[normalize-space(text())='Select Tools']/following::input)[1]";
  }

  toolPickerSearchBar() {
    return "//span[normalize-space(text())='Http']/following::input";
  }

  connectorSearchBar() {
    return "(//p[normalize-space(text())='Select Connectors']/following::input)[1]";
  }

  selectConnector() {
    return "//div[@class='m_f85678b6 mantine-Avatar-root']/following::img[@alt='arrow']";
  }

  toolSearchBar() {
    return "(//p[normalize-space(text())='Select Tools']/following::input)[1]";
  }

  selectTool() {
    return "//div[contains(@class,'toolPicker_connectorList')]//p";
  }

  kbToolPickerFinalize() {
    return "(//p[normalize-space()='deKnowledgeQnA@knowl...'])[1]";
  }

  clickHttpTaskConnectors() {
    return "//button[@role='tab']//span[text()='Http']";
  }

  taskNameInput() {
    return "//input[@placeholder='Task Name']";
  }

  taskPrompt() {
    return "//textarea[@placeholder=\"Type '/' to select tools\"]";
  }

  taskSubmit() {
    return "(//button[normalize-space()='Submit'])[1]";
  }

  searchTaskField() {
    return "//input[@placeholder='Search by name or id']";
  }

  tasksNavigationLink() {
    return "//p[text()='Tasks']";
  }

  tasksCreateButton() {
    return "getByRole('button', { name: 'Create' })";
  }

  tasksNavBar() {
    return "//p[contains(@class,'navigation-link_')][normalize-space()='Tasks']";
  }

  tasksHybridToggle() {
    return "(//div[@class='m_9307d992 mantine-Switch-track'])[3]";
  }
}

module.exports = new TasksSelectors();