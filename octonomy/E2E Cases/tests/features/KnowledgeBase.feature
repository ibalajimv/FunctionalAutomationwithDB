Feature: Knowledge Base
  As a user
  I want to manage knowledge base
  So that I can store and retrieve information

  Background:
    Given I open the Talentship URL
    When I click the Microsoft login button
    And I enter email and click next
    And I enter password and click next
    And I click Yes on the next page
    Then I should be redirected to the reports page

  Scenario: Manage knowledge base
    Given I am on the reports page
    When I add to knowledge base
    Then the information should be stored