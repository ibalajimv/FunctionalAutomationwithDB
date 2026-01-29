Feature: ChatBot
  As a user
  I want to interact with the chatbot
  So that I can get responses

  Background:
    Given I open the Talentship URL
    When I click the Microsoft login button
    And I enter email and click next
    And I enter password and click next
    And I click Yes on the next page
    Then I should be redirected to the reports page

  Scenario: Chat with bot
    Given I am on the reports page
    When I send a message to the chatbot
    Then I should receive a response