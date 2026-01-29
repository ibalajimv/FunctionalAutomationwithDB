Feature: Task Management
  As a user
  I want to create and configure tasks
  So that I can set up automated workflows

  Background:
    Given I open the Talentship URL
    When I click the Microsoft login button
    And I enter email and click next
    And I enter password and click next
    And I click Yes on the next page
    Then I should be redirected to the reports page

  Scenario: Create a new task
    Given I am on the reports page
    When I navigate to the task creation page
    And I enter task name and description
    And I select a tool from shared connectors
    And I configure knowledge base settings
    And I set LLM strategy
    And I save the task
    Then the task should be created successfully

  Scenario: Attach file to task
    Given I have a task open
    When I click to attach a file
    And I select a file to upload
    Then the file should be attached to the task