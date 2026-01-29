Feature: Insights
  As a user
  I want to view insights
  So that I can analyze data

  Background:
    Given I open the Talentship URL
    When I click the Microsoft login button
    And I enter email and click next
    And I enter password and click next
    And I click Yes on the next page
    Then I should be redirected to the reports page

  Scenario: View insights
    Given I am on the reports page
    When I navigate to insights
    Then I should see insights data