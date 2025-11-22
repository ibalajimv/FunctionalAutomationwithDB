Feature: Microsoft Sign In to Talentship
  As a user
  I want to sign in to Talentship using Microsoft authentication
  So that I can access the conversations page

  Scenario: Successful Microsoft sign in flow
    Given I open the Talentship URL
    When I click the Microsoft login button
    And I enter email and click next
    And I enter password and click next
    And I click Yes on the next page
    Then I should be redirected to the conversations page