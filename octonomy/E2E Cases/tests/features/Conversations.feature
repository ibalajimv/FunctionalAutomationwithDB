Feature: Conversations
  As a user
  I want to manage conversations
  So that I can view and interact with chats

  Background:
    Given I open the Talentship URL
    When I click the Microsoft login button
    And I enter email and click next
    And I enter password and click next
    And I click Yes on the next page
    Then I should be redirected to the reports page

  Scenario: View conversations
    Given I am on the reports page
    When I select a conversation
    Then I should see the conversation details