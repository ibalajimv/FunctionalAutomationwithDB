class ChatBot {

l_Sendbutton_01() {
  return this.page.locator(
    "//body/div[@class='m_7485cace mantine-Container-root']/div[@role='presentation']/div[@class='chatAgent-module_oc_footer__l5WXk']/div[@class='chatInput-module_oc_chatInput_wrapper__PbkdO']/button[1]//*[name()='svg']"
  );
}

l_WidgetIcon() {
  return this.page.locator("//div[@class='oc_chat-widget']");
}

l_Octonomylogo() {
  return this.page.locator("//div[@class='chatAgent-module_oc_footer_poweredby__sH42y']");
}

l_Disclaimer() {
  return this.page.locator("//div[@class='chat-footer-module_oc_footer_text__fezoR']");
}

l_Widget() {
  return this.page.locator("//div[@class='oc_chat-widget']");
}

chatBotMessageField() {
  return this.page.locator("//textarea[@class='chatInput-module_oc_widget_textarea__46zTI']");
}

sendButton() {
  return this.page.locator("/html/body/div[1]/div[3]/div[1]/button");
}

l_AssertReplyMessage() {
  return this.page.locator("(//p[normalize-space()='Hello! How can I assist you today?'])[1]");
}

l_NewConversation() {
  return this.page.locator("//p[normalize-space(text())='New Conversation']");
}

l_NewConversationConfirm() {
  return this.page.locator("//button[@class='confirmationModal-module_copyBtn__IbqWm']");
}

l_NewConversationCancel() {
  return this.page.locator("//button[@class='confirmationModal-module_chatbotCancelBtn__u0EfF']");
}

l_DebugModeToggle() {
  return this.page.locator("//label[@class='switch-module_switch__PHtau']");
}

l_AgentThoughtProcess() {
  return this.page.locator("(//p[text()='Agent thought process'])[1]");
}

l_GeneratedResponse() {
  return this.page.locator("(//p[@class='thoughtProcessModal-module_oc_divider__KvQWY'])[2]");
}

l_Sendbutton() {
  return this.page.locator("//button[contains(@class,'send-button-module_oc_send_button')]");
}

l_Newchat() {
  return this.page.locator("//span[normalize-space()='New Chat']");
}

l_TextArea() {
  return this.page.locator("//textarea[@id='oc_user_input_textarea']");
}
}