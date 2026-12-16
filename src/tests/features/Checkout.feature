# Feature: Checkout Information

  # US-01: Provide Checkout Information

    # As a customer,
    # I want to provide my personal information during checkout,
    # so that I can proceed with my purchase.

    # Acceptance Criteria:

      # AC1: The first name field is required.                                         -> TC_CHECKOUT_001
      # AC2: The last name field is required.                                          -> TC_CHECKOUT_002
      # AC3: The ZIP code field is required.                                           -> TC_CHECKOUT_003
      # AC4: The first name must not exceed 15 characters.                             -> TC_CHECKOUT_004
      # AC5: The last name must not exceed 15 characters.                              -> TC_CHECKOUT_005
      # AC6: The ZIP code must not exceed 10 characters.                               -> TC_CHECKOUT_006

      # AC7: Invalid checkout information prevents the customer from proceeding.      -> TC_CHECKOUT_001,2...6

@Checkout
Feature: Checkout Information

  Background:
    Given the user is on the login page
    And the user logs in with username "standard_user" and password "secret_sauce"
    And the user is on the inventory page
    And the user adds the "Sauce Labs Backpack" to the cart
    And the user adds the "Sauce Labs Bike Light" to the cart
    And the user opens the shopping cart
    And the cart page heading should be displayed
    When the user proceeds to checkout
    Then the checkout information page should be displayed

  @Regression @Checkout @TC_CHECKOUT_001
  Scenario Outline: TC_CHECKOUT_001: Checkout with an empty first name
    When the user submits checkout information with first name "" last name "Doe" and ZIP code "12345"
    Then the checkout information page should remain displayed
    And the checkout error message should indicate invalid details "<expectedMessage>"

    Examples:
      | expectedMessage        |
      | First Name is required |

  @Regression @Checkout @TC_CHECKOUT_002
  Scenario Outline: TC_CHECKOUT_002: Checkout with an empty last name
    When the user submits checkout information with first name "John" last name "" and ZIP code "12345"
    Then the checkout information page should remain displayed
    And the checkout error message should indicate that the last name is required "<expectedMessage>"

    Examples:
      | expectedMessage       |
      | Last Name is required |

  @Regression @Checkout @TC_CHECKOUT_003
  Scenario Outline: TC_CHECKOUT_003: Checkout with an empty ZIP code
    When the user submits checkout information with first name "John" last name "Doe" and ZIP code ""
    Then the checkout information page should remain displayed
    And the checkout error message should indicate that the ZIP code is required "<expectedMessage>"

    Examples:
      | expectedMessage         |
      | Postal Code is required |

  @Regression @Checkout @TC_CHECKOUT_004
  Scenario Outline: TC_CHECKOUT_004: Checkout with a first name exceeding the maximum length
    When the user submits checkout information with first name "ABCDEFGHIJKLMNOPQRSTU" last name "Doe" and ZIP code "12345"
    Then the checkout information page should remain displayed
    And the checkout error message should indicate that the first name is too long "<expectedMessage>"

    Examples:
      | expectedMessage                               |
      | First Name must be at most 15 characters long |

  @Regression @Checkout @TC_CHECKOUT_005
  Scenario Outline: TC_CHECKOUT_005: Checkout with a last name exceeding the maximum length
    When the user submits checkout information with first name "John" last name "ABCDEFGHIJKLMNOPQRSTU" and ZIP code "12345"
    Then the checkout information page should remain displayed
    And the checkout error message should indicate that the last name is too long "<expectedMessage>"

    Examples:
      | expectedMessage                              |
      | Last Name must be at most 15 characters long |

  @Regression @Checkout @TC_CHECKOUT_006
  Scenario Outline: TC_CHECKOUT_006: Checkout with a ZIP code exceeding the maximum length
    When the user submits checkout information with first name "John" last name "Doe" and ZIP code "12345678"
    Then the checkout information page should remain displayed
    And the checkout error message should indicate that the ZIP code is too long "<expectedMessage>"

    Examples:
      | expectedMessage                                |
      | Postal Code must be at most 10 characters long |



