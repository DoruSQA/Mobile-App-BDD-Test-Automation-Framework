# Feature: Purchase

  # US-01: Complete Purchase

    # As a customer,
    # I want to complete a purchase by providing my checkout information,
    # so that I can successfully order one or multiple products.

    # Acceptance Criteria:
      # AC1: A customer can add a product to the shopping cart.                      -> TC_E2E_001
      # AC2: A customer can add multiple products to the shopping cart.              -> TC_E2E_002
      # AC3: The checkout overview displays the correct product details.             -> TC_E2E_001, TC_E2E_002
      # AC4: The checkout overview displays the correct total price.                 -> TC_E2E_001, TC_E2E_002
      # AC5: A customer can complete a purchase using valid checkout information.    -> TC_E2E_001, TC_E2E_002
      # AC6: A successful purchase displays the confirmation icon and title.         -> TC_E2E_001, TC_E2E_002
      # AC7: A successful purchase displays the order confirmation message.          -> TC_E2E_001, TC_E2E_002


@E2E
Feature: Purchase

  Background:
    Given the user is on the login page
    And the user logs in with username "standard_user" and password "secret_sauce"
    And the user is on the inventory page

  @Smoke @Regression @Purchase @TC_E2E_001
  Scenario: TC_E2E_001: Purchase one item with valid customer details
    When the user adds the "Sauce Labs Backpack" to the cart
    And the user opens the shopping cart
    And the cart page heading should be displayed
    And the user records the cart product details
    And the user proceeds to checkout
    And the user submits checkout information with first name "John" last name "Doe" and ZIP code "12345"
    Then the checkout overview should contain the expected product details
    And the checkout overview should display the correct total price
    When the user completes the purchase
    Then the purchase confirmation icon should be visible
    And the purchase confirmation title should be displayed
    And the following purchase confirmation message should be displayed "<expectedMessage>"

    Examples:
      | expectedMessage                                                                         |
      | Your order has been dispatched, and will arrive just as fast as the pony can get there! |

  @Regression @Purchase @TC_E2E_002
  Scenario: TC_E2E_002: Purchase multiple items with valid customer details
    When the user adds the following products to the cart:
      | product                 |
      | Sauce Labs Backpack     |
      | Sauce Labs Bike Light |
    And the user opens the shopping cart
    And the cart page heading should be displayed
    And the user records the cart product details
    And the user proceeds to checkout
    And the user submits checkout information with first name "John" last name "Doe" and ZIP code "12345"
    Then the checkout overview should contain the expected product details
    And the checkout overview should display the correct total price
    When the user completes the purchase
    Then the purchase confirmation icon should be visible
    And the purchase confirmation title should be displayed
    And the following purchase confirmation message should be displayed "<expectedMessage>"

    Examples:
      | expectedMessage                                                                         |
      | Your order has been dispatched, and will arrive just as fast as the pony can get there! |
