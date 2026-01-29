Feature: Chat Widget – UI and Behaviour Validation

  Scenario: Verify if clicking the 'X' closes the widget and displays default launcher icon
    Given User has access to a site with the chat widget enabled
    And The chat widget is open
    When I click on the close icon of the widget
    Then The widget should close successfully
    And The default launcher icon should be visible

  Scenario: Verify if the send button is visible next to the text input field
    Given User is on a webpage where the chat widget is available
    When The chat widget is opened
    Then The send button should be visible next to the text input field

  Scenario: Verify if validation and error messages are shown correctly for empty input
    Given The chat widget is open
    When I click the send button without entering any text
    Then A validation or error message should be displayed
    And The message should indicate that input is required

  Scenario: Verify if the preview text dynamically updates when modified
    Given The agent used in the widget has a configurable preview text
    And The chat widget is available
    When I update the preview text configuration
    Then The updated preview text should be displayed dynamically in the widget

  Scenario: Verify if clicking the arrow icon toggles between expanded and collapsed widget states
    Given The chat widget is available on the webpage
    When I click on the arrow icon
    Then The widget should collapse
    When I click on the arrow icon again
    Then The widget should expand

  Scenario: Verify if chat widget opens on clicking the launcher icon
    Given The chat widget launcher icon is visible
    When I click on the launcher icon
    Then The chat widget should open successfully

  Scenario: Verify if user can type text into the chat input field
    Given The chat widget is open
    When I type text into the chat input field
    Then The entered text should be visible in the input field

  Scenario: Verify if sent message appears in the chat window
    Given The chat widget is open
    And I have entered a message in the input field
    When I click the send button
    Then The message should appear in the chat conversation area

  Scenario: Verify if widget UI loads correctly on page refresh
    Given The chat widget is enabled on the webpage
    When I refresh the page
    Then The widget should load correctly without UI issues

  Scenario: Verify if chat widget is responsive across screen sizes
    Given The chat widget is available
    When I resize the browser window or switch to a different screen size
    Then The widget should remain usable and responsive