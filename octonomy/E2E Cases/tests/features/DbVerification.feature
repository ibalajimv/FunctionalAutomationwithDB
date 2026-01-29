Feature:
  I want to verify database changes after frontend operations
  So that I can ensure data integrity

  Background:
    Given I am on the reports page

  Scenario: Verify agent creation in database
    When I create a new agent with name "DB Test Agent"
    Then I should see the latest record in table "agents" has field "name" equals "DB Test Agent"
    And I should see the latest record in table "agents" has field "status" equals "active"

  Scenario: Verify agent update in database
    Given I verify the record with id "123" exists in table "agents"
    When I update the agent with id "123" and set name to "Updated Agent Name"
    Then I should see the field "name" equals "Updated Agent Name" in table "agents" where id is "123"

  Scenario: Verify agent with multiple conditions
    When I create an agent with name "Multi Field Test" and description "Test Description"
    Then I should see the record exists in table "agents" with conditions:
      | field       | value            |
      | name        | Multi Field Test |
      | description | Test Description |

  Scenario: Query database and verify results
    When I query the database "SELECT * FROM agents WHERE name = 'Test Agent' ORDER BY created_at DESC LIMIT 1"
    Then I should see at least 1 record(s) in the query result
    And I should see the field "status" in the last query result equals "active"

  Scenario: Get latest record and verify multiple fields
    When I get the latest record from table "agents"
    Then I should see the last database record has field "name" is not null
    And I should see the last database record has field "created_at" is not null

