Feature: Tools Page – HTTP and Shared Tabs Validation
  This feature validates listing, creation, update, deletion,
  and visibility of tools under HTTP and Shared tabs.

  Background:
    Given I login to Octonomony with valid SSO
    And I navigate to the Tools page

  Scenario: Verify HTTP tab contains only custom HTTP tools
    When I switch to the HTTP tab
    Then the HTTP tab should be highlighted
    And only HTTP connectors should be listed
    And shared connectors and tools should not be displayed

  Scenario: Verify tool card details in HTTP tab
    When I switch to the HTTP tab
    Then each tool card should display connector name
    And tool name should be visible
    And tool description should be visible
    And HTTP method should be displayed
    And ellipsis menu should be available
    And View Details button should be visible

  Scenario: Verify ellipsis menu options in HTTP tool card
    When I switch to the HTTP tab
    And I click on the ellipsis menu of a tool card
    Then Delete option should be displayed

  Scenario: Verify View Details navigation from HTTP tool card
    When I switch to the HTTP tab
    And I click on View Details button of a tool
    Then I should be navigated to the tool details page

  Scenario: Verify delete confirmation modal for HTTP tool
    When I switch to the HTTP tab
    And I click on the ellipsis menu of a tool card
    And I click on Delete
    Then a confirmation modal should be displayed

  Scenario: Verify delete modal when HTTP tool is in use
    When I attempt to delete an HTTP tool that is in use
    Then delete option should be disabled
    And consuming tasks should be listed in the modal

  Scenario: Verify delete modal when HTTP tool is not mapped to any task
    When I attempt to delete an unused HTTP tool
    Then confirm and cancel buttons should be displayed
    When I confirm deletion
    Then the tool should be deleted
    And I should be redirected to the overview page

  Scenario: Verify cancel deletion of HTTP tool
    When I attempt to delete an HTTP tool
    And I click on Cancel
    Then the tool should not be deleted
    And I should be redirected to the overview page

  Scenario: Create a new custom HTTP tool
    When I switch to the HTTP tab
    And I click on the Create button
    Then the create tool modal should be displayed
    And Tool Name field should be visible
    And Tool Description field should be visible
    And Add Connector option should be visible

  Scenario: Save custom HTTP tool as draft
    When I provide valid tool name and description
    And I click on Continue
    Then I should be navigated to the tool details page
    And the tool should be saved as draft

  Scenario: Verify default values in HTTP tool details page
    Then the entered tool details should be prefilled
    And HTTP method should be defaulted to GET

  Scenario: Change HTTP method to POST
    When I change the HTTP method to POST
    Then POST method should be selected successfully

  Scenario: Configure POST request details
    When I provide a valid endpoint URL
    And I provide valid request body and parameters
    And I click on Save and Activate
    Then the tool should be created successfully
    And I should be redirected to the overview page

  Scenario: Verify newly created HTTP tool availability
    When I switch to the HTTP tab
    Then the newly created tool should be listed

  Scenario: Update existing custom HTTP tool
    When I switch to the HTTP tab
    And I click on View Details of an existing tool
    Then tool details page should display prefilled data

  Scenario: Modify HTTP tool method and save
    When I update the HTTP method to GET
    Then Save button should be enabled
    When I click on Save
    Then the tool details should be updated
    And I should be redirected to the overview page

  Scenario: Verify Shared tab contains only common tools
    Then the Shared tab should be active by default
    And only common connectors should be listed
    And custom HTTP connectors should not be displayed

  Scenario: Verify tool card details in Shared tab
    Then each shared tool card should display connector name
    And tool name should be visible
    And tool description should be visible
    And View More option should be shown for lengthy descriptions
    And HTTP method should be displayed