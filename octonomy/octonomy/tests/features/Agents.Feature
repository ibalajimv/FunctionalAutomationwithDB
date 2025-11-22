Feature: Agents Page Navigation and Agent Creation
  As a user
  I want to navigate to the Agents page and create an agent
  So that I can access agent creation options

  Scenario: Navigate to Agents page and verify agent types
    Given I am on the login page
    When I click AgentNavButton
    And I click AgentCreateButton
    Then I should see ChatBotAgent, OpsAgent and OpenLiveAgent are visible

  Scenario: Agent field validation
    Given I am on the login page
    When I click AgentNavButton
    And I click AgentCreateButton
    And I click ChatBotCreateButton
    And I provide 60 characters in AgentNameField
    Then I should see the field validation message AgentNameValidation
    When I clear the field AgentNameField
    And I provide valid input "AutomateAgent" in AgentNameField
    And I provide input "Test" in Description
    And I click ContinueButton

  Scenario: Create and publish ChatBot agent
    Given I am on the login page
    When I click AgentNavButton
    And I click AgentCreateButton
    And I click ChatBotCreateButton
    And I input random data on AgentNameField
    And I input random data on Description
    And I click ContinueButton
    And I input random data in TaskNameField
    And I input random data in PromptField
    And I click SaveButton
    And I click ConfigurationButton
    And I enter random value in InputPreviewText
    And I click SaveButton
    And I click PublishButton
    And I click ChatBotPopUpURL
    And I provide "Hi" in ChatbotField in the new tab
    And I click ChatbotSubmit
    Then I should see the ReplyMessage is shown

