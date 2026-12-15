# Feature: Product Catalog

  # US-01: Display Product Catalog

    # As a customer,  
    # I want to view the available products in the inventory,  
    # so that I can browse the catalog and see the information needed to make a purchase decision.

    # Acceptance Criteria:
      # AC1: The inventory page displays at least one product.                               ->TC_CATALOG_001
      # AC2: Each product has a visible name.                                                ->TC_CATALOG_001
      # AC3: Each product has a visible and valid price.                                     ->TC_CATALOG_001



  # US-02: Sort products

    # As a customer,  
    # I want to sort the products by name or price in ascending and descending order,  
    # so that I can easily find products based on my preferences.

    # Acceptance Criteria:
      # AC1: Products can be sorted by name in ascending order (A to Z).                   ->TC_CATALOG_002
      # AC2: Products can be sorted by name in descending order (Z to A).                  ->TC_CATALOG_003
      # AC3: Products can be sorted by price in ascending order (low to high).             ->TC_CATALOG_004
      # AC4: Products can be sorted by price in descending order (high to low).            ->TC_CATALOG_005
      # AC5: The displayed product order matches the selected sorting criteria.            ->TC_CATALOG_002,3..5


@Inventory
Feature: Product Catalog

  Background:
    Given the user is on the login page
    And the user logs in with username "standard_user" and password "secret_sauce"
    And the user is on the inventory page

  # Product listing verification
  @Smoke @Regression @TC_CATALOG_001
  Scenario: TC_CATALOG_001: Verify product listing on the inventory page
    Then the product catalog should contain at least one product
    And each product should have a visible name
    And each product should have a valid price

  # Product sorting verification
  @Regression @TC_CATALOG_002
  Scenario: TC_CATALOG_002: Sort products by name in ascending order
    When the user sorts products "asc" by name "Name (A to Z)"
    Then the products should be sorted by name in specified order

  @Regression @TC_CATALOG_003
  Scenario: TC_CATALOG_003: Sort products by name in descending order
    When the user sorts products "desc" by name "Name (Z to A)"
    Then the products should be sorted by name in specified order

  @Regression @TC_CATALOG_004 @Smoke
  Scenario: TC_CATALOG_004: Sort products by price in ascending order
    When the user sorts products "asc" by price "Price (low to high)"
    Then the products should be sorted by price in specified order

  @Regression @TC_CATALOG_005
  Scenario: TC_CATALOG_005: Sort products by price in descending order
    When the user sorts products "desc" by price "Price (high to low)"
    Then the products should be sorted by price in specified order
