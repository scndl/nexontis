Feature: Reqres API scenarios

  Background:
    Given I use the Reqres API

  @api @list
  Scenario: Get list of users and print odd IDs
    When I request a list of users
    Then the request should be successful
    And I print users with odd IDs to the report

  @api @create
  Scenario: Create a new user
    When I create a new user with name "morpheus" and job "leader"
    Then the creation should be successful
    And the creation date should be today

  @api @update
  Scenario: Update a user
    When I update user with id 2 with name "neo" and job "the one"
    Then the update should be successful
    And the response body should match the request body where applicable

  @api @delay
  Scenario Outline: Response time check
    When I request a list of users with delay "<delay>"
    Then the request should be successful
    And the response time should be less than or equal to 1000 ms

    Examples:
      | delay |
      | 0     |

  @api @login
  Scenario: Login without password
    When I try to login with email "peter@klaven" and no password
    Then the login should fail
