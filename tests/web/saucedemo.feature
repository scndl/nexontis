Feature: SauceDemo purchase and login flows

  Background:
    Given I am on the SauceDemo login page

  @ui @purchase
  Scenario: Purchase flow - remove one item
    When I log in as "standard_user" with password "secret_sauce"
    And I add all products to the cart
    And I open the cart
    And I remove the item number 3 from the cart
    And I proceed to checkout with first name "John", last name "Doe", postal code "00-001"
    Then the checkout overview should show total items count "5"
    When I finish the purchase
    Then I should see that the order is confirmed

  @ui @problem_user
  Scenario: Add product from product page
    When I log in as "problem_user" with password "secret_sauce"
    And I open the product details for "Sauce Labs Backpack"
    And I add the product to the cart from the product details page
    And I open the cart
    Then I should see "Sauce Labs Backpack" in the cart

  @ui @sorting
  Scenario: Sort products by name
    When I log in as "standard_user" with password "secret_sauce"
    And I sort products by name "Name (A to Z)"
    Then the product list should be sorted alphabetically ascending

  @ui @locked_out
  Scenario: Locked out user cannot login
    When I log in as "locked_out_user" with password "secret_sauce"
    Then the login should fail with error "Epic sadface: Sorry, this user has been locked out."
