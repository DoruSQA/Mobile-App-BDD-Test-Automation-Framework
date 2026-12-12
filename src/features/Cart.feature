# Feature: Shopping Cart

  # US-01: Add Products to Shopping Cart

    # As a customer,
    # I want to add one or multiple products to the shopping cart,
    # so that I can collect the products I intend to purchase.

    # Acceptance Criteria:
      # AC1: A customer can add a product to the shopping cart.                         -> TC_CART_001
      # AC2: The cart badge displays the correct number of added products.              -> TC_CART_001, TC_CART_002
      # AC3: The shopping cart displays the added products.                             -> TC_CART_001, TC_CART_002
      # AC4: Each added product displays the correct price.                             -> TC_CART_001, TC_CART_002
      # AC5: A customer can add multiple products to the shopping cart.                 -> TC_CART_002

  # US-02: Remove Products from Shopping Cart

    # As a customer,
    # I want to remove products from the shopping cart,
    # so that I can update my selection before proceeding to checkout.

    # Acceptance Criteria:
      # AC1: A customer can remove a product from the shopping cart.                    -> TC_CART_003
      # AC2: The cart badge displays the updated number of products after removal.      -> TC_CART_003
      # AC3: The removed product is no longer displayed in the shopping cart.           -> TC_CART_003
      # AC4: Other products remain in the shopping cart after removing a product.       -> TC_CART_003

@Cart
Feature: Shopping Cart

  Background:
    Given the user is on the login page
    And the user logs in with username "standard_user" and password "secret_sauce"
    And the user is on the inventory page

  @Smoke @Regression @TC_CART_001
  Scenario: TC_CART_001: Add one product to the shopping cart
    When the user adds the "Sauce Labs Backpack" to the cart
    Then the cart badge should display "1"
    When the user opens the shopping cart
    Then the shopping cart screen should be displayed
    And the shopping cart should contain the "Sauce Labs Backpack"
    And the product price should be "$29.99"

  @Regression @TC_CART_002
  Scenario: TC_CART_002: Add multiple products to the shopping cart
    When the user adds the following products to the cart:
      | product                 |
      | Sauce Labs Backpack     |
      | Sauce Labs Bike Light |
    Then the cart badge should display "2"
    When the user opens the shopping cart
    Then the shopping cart screen should be displayed
    And the shopping cart should contain the following products:
      | product                 |
      | Sauce Labs Backpack     |
      | Sauce Labs Bike Light |
    And the shopping cart should display the following product prices:
      | product                 | price  |
      | Sauce Labs Backpack     | $29.99 |
      | Sauce Labs Bike Light | $9.99 |

  @Regression @TC_CART_003
  Scenario: TC_CART_003: Remove product from the shopping cart
    When the user adds the following products to the cart:
      | product                 |
      | Sauce Labs Backpack     |
      | Sauce Labs Bike Light |
    Then the cart badge should display "2"
    When the user opens the shopping cart
    And the user removes the "Sauce Labs Backpack" from the cart
    Then the cart badge should display "1"
    And the shopping cart should contain the "Sauce Labs Bike Light"
