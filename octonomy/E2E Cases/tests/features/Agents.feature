Feature: Agents Page Navigation and Agent Creation

  Background:
    Given I open the Talentship application
    When I click the Microsoft login button
    And I enter a valid email and click Next
    And I enter a valid password and click Next
    And I confirm the sign-in by clicking Yes
    Then I should be redirected to the Reports page

  Scenario: Navigate to Agents page and verify available agent types
    When I navigate to the Agents page
    And I click the Create Agent button
    Then I should see the following agent types:
      | ChatBot Agent |
      | Ops Agent     |
      | OpenLive Agent|