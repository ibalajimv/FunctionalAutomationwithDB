Feature: Access Management
  As a user
  I want to manage access
  So that I can control permissions

Background:
    Given I open the Talentship URL
    When I click the Microsoft login button
    And I enter email and click next
    And I enter password and click next
    And I click Yes on the next page
    Then I should be redirected to the reports page

Scenario: Navigate to access management page
    Given I am on the reports page
    When I navigate to access management
    Then I should see access options

Scenario: Navigate to access management page
    Given I am on the reports page
    When I navigate to access management
    Then I should see access options

Scenario: Verify the Search functionality in the Access Management page
    Given I am on the reports page
    When I navigate to the Access Management page
    And I enter "Balaji Manthala vijayakumar" in the search box
    Then I should see "Balaji Manthala vijayakumar" displayed in the access management table