Feature: Tools – HTTP Tab Functionality Validation
  This feature validates HTTP tools listing, visibility, search, pagination,
  and tool detail navigation in the Tools module.

  Background:
    Given I open the Talentship URL
    When I click the Microsoft login button
    And I enter email and click next
    And I enter password and click next
    And I click Yes on the next page
    Then I should be redirected to the reports page
    And I navigate to the Tools page
    And I click on the HTTP tab

  Scenario: Verify the HTTP tab contains only the custom tools
    Then the HTTP tab should be highlighted
    And I should see only the custom HTTP tools listed
    And shared connectors and tools should not be displayed

  Scenario: Verify the tool card in the HTTP tab
    Then the HTTP tab should be highlighted
    And I should see a tool card displayed
    And the tool card should contain tool name
    And the tool card should contain description
    And the tool card should contain created by information

  Scenario: Verify clicking a tool card opens the tool details page
    When I click on a tool card
    Then the tool details page should be displayed
    And the tool information should match the selected tool

  Scenario: Verify search functionality in the HTTP tools tab
    When I enter a valid tool name in the search field
    Then only matching HTTP tools should be displayed

  Scenario: Verify no results message for invalid search in HTTP tab
    When I enter an invalid tool name in the search field
    Then I should see a no results found message

  Scenario: Verify pagination in the HTTP tools tab
    When I navigate using pagination controls
    Then the HTTP tools list should update accordingly