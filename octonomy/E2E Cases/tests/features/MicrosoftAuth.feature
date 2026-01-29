Feature: Microsoft Authentication
  As a user
  I want to authenticate using Microsoft
  So that I can access the application

  Scenario: Successful Microsoft login
    Given I am on the login page
    When I click the Microsoft login button
    And I enter valid email and click next
    And I enter valid password and click next
    And I click Yes on the consent page
    Then I should be logged in successfully

  Scenario: Failed Microsoft login with wrong password
    Given I am on the login page
    When I click the Microsoft login button
    And I enter valid email and click next
    And I enter invalid password and click next
    Then I should see an error message